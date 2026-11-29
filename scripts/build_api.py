"""Regenera web/items.json, web/names_esMX.json, web/names_esES.json, web/icons.jpg y web/atlas.json
exclusivamente desde la API oficial de Battle.net para WoW Forever (namespace static-forever-us)."""
import argparse
import collections
import json
import os
import re
from PIL import Image

BAD_NAME = re.compile(
    r"^(OLD|TestBoots|Ring of Critical Testing|QATest|90 Epic |Monster - |Test |Unused |Placeholder)"
    r"|\bQA\b|\(Test\)|\(DND\)|\bTEST\b|\bUNUSED\b|Deprecated|\[PH\]|\[TMP\]|\[DNT\]|\bDEBUG\b|\bPH\b",
    re.I,
)

QUALITY_MAP = {
    "POOR": 0, "COMMON": 1, "UNCOMMON": 2, "RARE": 3, "EPIC": 4, "LEGENDARY": 5,
}

BIND_MAP = {
    "ON_ACQUIRE": 1, "ON_EQUIP": 2, "ON_USE": 3, "QUEST": 1,
}

INV_SLOT = {
    "HEAD": "Head", "NECK": "Neck", "SHOULDER": "Shoulder", "BODY": "Shirt",
    "CHEST": "Chest", "ROBE": "Chest", "WAIST": "Waist", "LEGS": "Legs",
    "FEET": "Feet", "WRIST": "Wrist", "HAND": "Hands", "FINGER": "Finger",
    "TRINKET": "Trinket", "CLOAK": "Back", "TABARD": "Tabard",
}

WEAPON_SLOT = {
    "WEAPON": "One-Hand", "WEAPONMAINHAND": "Main Hand", "WEAPONOFFHAND": "Off Hand",
    "TWOHWEAPON": "Two-Hand", "RANGED": "Ranged", "RANGEDRIGHT": "Ranged", "THROWN": "Thrown",
}

STAT_MAP = {
    "STAMINA": "sta", "AGILITY": "agi", "INTELLECT": "int", "STRENGTH": "str", "SPIRIT": "spi",
    "CRIT_RATING": "crit", "HIT_RATING": "hit", "HASTE_RATING": "haste", "EXPERTISE_RATING": "exp",
    "ATTACK_POWER": "ap", "RANGED_ATTACK_POWER": "rap",
    "SPELL_POWER": "sp", "SPELL_DAMAGE_DONE": "sd", "SPELL_HEALING_DONE": "heal",
    "MANA_REGENERATION": "mp5", "HEALTH_REGEN": "hp5",
    "DEFENSE_SKILL_RATING": "def", "DODGE_RATING": "dodge", "PARRY_RATING": "parry",
    "BLOCK_RATING": "block", "BLOCK_VALUE": "bv", "EXTRA_ARMOR": "barm",
    "SPELL_PENETRATION": "spen",
    "FIRE_RESISTANCE": "rfire", "FROST_RESISTANCE": "rfrost", "NATURE_RESISTANCE": "rnat",
    "SHADOW_RESISTANCE": "rsha", "ARCANE_RESISTANCE": "rarc",
}

SCHOOL_DMG_STATS = {
    "BONUS_STAT_FIRE_DAMAGE_DONE", "BONUS_STAT_SHADOW_DAMAGE_DONE",
    "BONUS_STAT_FROST_DAMAGE_DONE", "BONUS_STAT_NATURE_DAMAGE_DONE",
    "BONUS_STAT_ARCANE_DAMAGE_DONE", "BONUS_STAT_HOLY_DAMAGE_DONE",
}


def classify_item(item):
    """Mapea item_class, item_subclass e inventory_type al esquema (c, t, s) de la web."""
    ic = (item.get("item_class") or {}).get("name") or ""
    sub = (item.get("item_subclass") or {}).get("name") or "Miscellaneous"
    inv = (item.get("inventory_type") or {}).get("type") or ""

    if inv == "HOLDABLE":
        return 0, "Miscellaneous", "Held In Off-hand"
    if inv == "SHIELD":
        return 0, "Shield", "Shield"
    if inv == "RELIC":
        return 0, sub, "Relic"
    if ic == "Armor":
        if inv in INV_SLOT:
            return 0, sub, INV_SLOT[inv]
        if inv == "TWOHWEAPON":
            return 0, sub, "Two-Hand"
        return None
    if ic == "Weapon" and inv in WEAPON_SLOT:
        slot = WEAPON_SLOT[inv]
        if sub in ("Axe", "Mace", "Sword"):
            sub_name = ("Two-Handed " if inv == "TWOHWEAPON" else "One-Handed ") + sub
        else:
            sub_name = sub
        return 1, sub_name, slot
    return None


def extract_stats_and_effects(pi):
    """Extrae stats numéricas (st) y textos de efectos (e) desde preview_item."""
    st = {}
    school_dmg = 0
    extra_eff = []

    for s in pi.get("stats") or []:
        t = (s.get("type") or {}).get("type")
        v = s.get("value")
        if not t:
            # Blizzard incluye las 5 resistencias con is_hidden=True junto a "+X to All Resistances".
            continue
        if t in STAT_MAP and v:
            k = STAT_MAP[t]
            st[k] = st.get(k, 0) + v
        elif t in SCHOOL_DMG_STATS and v:
            school_dmg = max(school_dmg, v)
        else:
            ds = (s.get("display") or {}).get("display_string")
            if ds:
                extra_eff.append("Equip: " + ds)

    if school_dmg and "sd" not in st and "sp" not in st:
        st["sd"] = school_dmg
    if st.get("sd") and st.get("heal") and st["sd"] == st["heal"] and "sp" not in st:
        st["sp"] = st.pop("sd")
        st.pop("heal")

    spells = [sp.get("description", "").strip() for sp in (pi.get("spells") or []) if sp.get("description")]
    effects = [e for e in (spells + extra_eff) if e]
    return st, " | ".join(effects) if effects else None


def update_atlas(web_dir, old_items_by_id, clean_items, media_map, icons_dir):
    """Conserva iconos exactos existentes y añade los nuevos iconos oficiales al atlas web/icons.jpg."""
    atlas_path = os.path.join(web_dir, "atlas.json")
    icons_path = os.path.join(web_dir, "icons.jpg")
    atlas = json.load(open(atlas_path, encoding="utf-8"))
    cols, tile, old_n = atlas["cols"], atlas["t"], atlas["n"]
    im_atlas = Image.open(icons_path).convert("RGB")

    # Mapear items que ya tenían icono exacto (sin icx) en el atlas actual
    item_ic = {}
    fid_to_ic = {}
    new_fids = []

    for d in clean_items:
        iid = d["id"]
        prev = old_items_by_id.get(iid)
        if prev and not prev.get("icx") and prev.get("ic") is not None and prev["ic"] < old_n:
            item_ic[iid] = (prev["ic"], False)
            continue
        m = media_map.get(str(iid))
        if m and m.get("fid"):
            fid = str(m["fid"])
            jpg_path = os.path.join(icons_dir, f"{fid}.jpg")
            if os.path.exists(jpg_path) and os.path.getsize(jpg_path) > 0:
                if fid not in fid_to_ic:
                    fid_to_ic[fid] = old_n + len(new_fids)
                    new_fids.append((fid, jpg_path))
                item_ic[iid] = (fid_to_ic[fid], False)

    total_n = old_n + len(new_fids)
    new_rows = (total_n + cols - 1) // cols
    if new_fids:
        new_atlas = Image.new("RGB", (cols * tile, max(im_atlas.height, new_rows * tile)), (20, 20, 24))
        new_atlas.paste(im_atlas, (0, 0))
        for fid, jpg_path in new_fids:
            idx = fid_to_ic[fid]
            ic_im = Image.open(jpg_path).convert("RGB")
            w, h = ic_im.size
            c = int(min(w, h) * 0.06)
            ic_im = ic_im.crop((c, c, w - c, h - c)).resize((tile, tile), Image.LANCZOS)
            new_atlas.paste(ic_im, ((idx % cols) * tile, (idx // cols) * tile))
        new_atlas.save(icons_path, quality=84, optimize=True)
        json.dump({"cols": cols, "t": tile, "n": total_n}, open(atlas_path, "w", encoding="utf-8"))
        print(f"Atlas actualizado: {old_n} -> {total_n} iconos (+{len(new_fids)} nuevos oficiales)", flush=True)

    return item_ic, total_n


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--cache-dir", required=True)
    ap.add_argument("--web-dir", default="web")
    args = ap.parse_args()

    api_items = json.load(open(os.path.join(args.cache_dir, "forever_full_items.json"), encoding="utf-8"))
    search_items = json.load(open(os.path.join(args.cache_dir, "forever_aw_search.json"), encoding="utf-8"))
    media_map = json.load(open(os.path.join(args.cache_dir, "forever_media_map.json"), encoding="utf-8"))
    icons_dir = os.path.join(args.cache_dir, "icons_56")

    items_path = os.path.join(args.web_dir, "items.json")
    old_items = json.load(open(items_path, encoding="utf-8")) if os.path.exists(items_path) else []
    old_by_id = {x["i"]: x for x in old_items}

    clean_api = []
    for sid, d in sorted(api_items.items(), key=lambda kv: int(kv[0])):
        name = d.get("name", "")
        inv = (d.get("inventory_type") or {}).get("type")
        q_type = (d.get("quality") or {}).get("type")
        if inv == "NON_EQUIP" or not d.get("is_equippable"):
            continue
        if q_type not in QUALITY_MAP:
            continue
        if BAD_NAME.search(name):
            continue
        if classify_item(d) is None:
            continue
        clean_api.append(d)

    item_ic, _ = update_atlas(args.web_dir, old_by_id, clean_api, media_map, icons_dir)

    # Fallback de icono por (c, t, s) por si algún item no tuviera media en la API
    fb = collections.defaultdict(collections.Counter)
    for d in clean_api:
        iid = d["id"]
        if iid in item_ic:
            c, t, s = classify_item(d)
            fb[(c, t, s)][item_ic[iid][0]] += 1
    fbm = {k: v.most_common(1)[0][0] for k, v in fb.items()}

    out_items = []
    names_mx = {}
    names_es = {}

    for d in clean_api:
        iid = d["id"]
        pi = d.get("preview_item") or {}
        c, t, s = classify_item(d)
        q = QUALITY_MAP[(d.get("quality") or {}).get("type")]
        st, eff = extract_stats_and_effects(pi)

        rec = {
            "i": iid,
            "n": d["name"],
            "q": q,
            "l": d.get("level") or 1,
            "r": d.get("required_level") or 0,
            "c": c,
            "t": t,
            "s": s,
            "st": st,
            "v": 1,
        }

        arm = (pi.get("armor") or {}).get("value")
        if arm:
            rec["a"] = arm

        w = pi.get("weapon") or {}
        if w:
            dmg = w.get("damage") or {}
            if dmg.get("min_value") is not None and dmg.get("max_value") is not None:
                rec["dmg"] = [dmg["min_value"], dmg["max_value"]]
            spd = (w.get("attack_speed") or {}).get("value")
            if spd:
                rec["sp_"] = round(spd / 1000.0, 2)
            dps = (w.get("dps") or {}).get("value")
            if dps:
                rec["dps"] = round(dps, 1)

        if eff:
            rec["e"] = eff

        set_name = ((pi.get("set") or {}).get("item_set") or {}).get("name")
        if set_name:
            rec["set"] = set_name

        cl_links = ((pi.get("requirements") or {}).get("playable_classes") or {}).get("links") or []
        if cl_links:
            rec["cl"] = ", ".join(cl["name"] for cl in cl_links if cl.get("name"))

        bind_type = (pi.get("binding") or {}).get("type")
        rec["b"] = BIND_MAP.get(bind_type, 0)

        if iid in item_ic:
            rec["ic"] = item_ic[iid][0]
        else:
            rec["ic"] = fbm.get((c, t, s), 0)
            rec["icx"] = 1

        # Conservar únicamente orígenes/fuentes de caída si existen para este ID oficial
        prev = old_by_id.get(iid)
        if prev:
            if prev.get("S"):
                rec["S"] = prev["S"]
            if prev.get("so"):
                rec["so"] = prev["so"]
            if prev.get("h") and not rec["r"] and prev["h"] != rec["r"]:
                rec["h"] = prev["h"]

        out_items.append(rec)

        s_names = (search_items.get(str(iid)) or {}).get("name") or {}
        if s_names.get("es_MX"):
            names_mx[str(iid)] = s_names["es_MX"]
        if s_names.get("es_ES"):
            names_es[str(iid)] = s_names["es_ES"]

    with open(items_path, "w", encoding="utf-8") as f:
        f.write("[\n" + ",\n".join(json.dumps(r, ensure_ascii=False, separators=(",", ":")) for r in out_items) + "\n]\n")

    json.dump(names_mx, open(os.path.join(args.web_dir, "names_esMX.json"), "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
    json.dump(names_es, open(os.path.join(args.web_dir, "names_esES.json"), "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))

    exact_icons = sum(1 for r in out_items if not r.get("icx"))
    print(f"web/items.json generado: {len(out_items)} items exclusivos de static-forever-us | iconos exactos: {exact_icons}/{len(out_items)} | names_esMX: {len(names_mx)} | names_esES: {len(names_es)}")


if __name__ == "__main__":
    main()
