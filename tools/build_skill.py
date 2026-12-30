"""Run with Python 3 and Node.js after updating NIL brand content or artwork."""
import json
from pathlib import Path
import subprocess
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED

root = Path(__file__).resolve().parents[1]
site = root / 'site'
skill = root / 'skills/nil-brand-core'
refs = skill / 'references'
data = json.loads(subprocess.check_output([
    'node', '-e', "global.window={};require('./site/js/content.js');require('./site/js/verbal.js');console.log(JSON.stringify(window.T))"
], cwd=root))


def lines(obj):
    if isinstance(obj, list):
        return [s for item in obj for s in lines(item)]
    if isinstance(obj, dict):
        if 'fa' in obj and 'en' in obj:
            return lines(obj['fa']) + lines(obj['en'])
        return [s for item in obj.values() for s in lines(item)]
    return [str(obj)]


def section(key, obj):
    return '## ' + key + '\n\n' + '\n\n'.join(lines(obj)) + '\n\n'


platform = '# NIL Brand Platform\n\n'
for key, value in data['sec'].items():
    if key.startswith('brand-'):
        field = {'personality': 'arch', 'story': 'why'}.get(key[6:], key[6:])
        platform += section(key, [value, data['brand'].get(field, [])])
(refs / 'platform.md').write_text(platform, encoding='utf8')

# Keep each analogy paired and exclude interface-only drag/reset labels.
mirror = data['mirror']
element = ['# نماد نیل | NIL brand element']
for key, value in data['sec'].items():
    if not key.startswith('element-'):
        continue
    element.append('## ' + key + ' · ' + ' / '.join(lines(value['t'])))
    element.extend(lines(value.get('p', [])))
    if key == 'element-light':
        for title, surface, nil in mirror['parallels']:
            element.append('### ' + ' / '.join(lines(title)))
            for lang in ('fa', 'en'):
                for label, text in [('surface', surface), ('nil', nil)]:
                    element.append(f"**{mirror[label][lang]}** — {text[lang]}")
    for chapter, field in [('element-mirror', 'facets'), ('element-uses', 'uses'),
                           ('element-rules', 'rules')]:
        if key == chapter:
            for title, text in mirror[field]:
                element.append('### ' + ' / '.join(lines(title)))
                element.extend(lines(text))
    if key == 'element-mirror':
        element.extend(lines(mirror['people']))
(refs / 'element.md').write_text('\n\n'.join(element) + '\n', encoding='utf8')

# Keep official numbering and the two languages together for evidence-based reviews.
guard = data['guardrails']
rules = ['# مرزهای نیل | NIL Guardrails', *guard['intro'], *guard['introEn']]
number = 0
for area in guard['areas']:
    rules.append(f"## {area['id']} · {area['t']['fa']} / {area['headingEn']}")
    assert len(area['rules']) == len(area['rulesEn'])
    for (fa, detail), (en, english) in zip(area['rules'], area['rulesEn']):
        number += 1
        rules.extend([f'### G{number:02} · {fa}', detail, f'**{en}**', english])
(refs / 'guardrails.md').write_text('\n\n'.join(rules) + '\n', encoding='utf8')

# Preserve the Persian source including examples, distinctions and spelling.
v = data['verbal']
guide = ['# ' + v['title'], v['edition'],
         'Use the Persian text as the source. English labels aid navigation. '
         'In each scale the first pole is on the right. ● marks the suggested position. '
         'Examples illustrate wording only. Verify operational details from the brief.']


def passage(items):
    guide.extend(['### ' + items[0], *items[1:]])


def axes(items):
    guide.append('\n'.join('- ' + item for item in items))


for part in v['sections']:
    key = part['id']
    guide.append(f"## {key} · {part['title']} / {part['en']}")
    content = v[key.removeprefix('verbal-')]
    if key == 'verbal-values':
        passage(content['foundation'])
        passage(content['intro'])
        for title, origin, text in content['items']:
            guide.extend(['#### ' + title, origin, text])
    elif key in ('verbal-voice', 'verbal-audiences', 'verbal-story'):
        guide.append(content['intro'])
        for item in content['items']:
            passage(item)
        if key == 'verbal-story':
            passage(content['tag'])
    elif key == 'verbal-tone':
        base = content['default']
        guide.extend([content['intro'], '### ' + content['dominant'], base['title']])
        axes(base['axes'])
        guide.append(base['note'])
        passage(content['touchpoints'])
        for channel in content['channels']:
            guide.extend(['#### ' + channel['title'], channel['intro']])
            axes(channel['axes'])
            guide.extend(channel['examples'])
        passage(content['community'])
    elif key == 'verbal-words':
        guide.append(content['intro'])
        for table in content['tables']:
            passage([table['title'], table['intro']])
            labels, *entries = table['rows']
            for row in entries:
                assert len(row) == len(labels)
                guide.append('\n'.join(f'- **{label}** — {cell}' for label, cell in zip(labels, row)))
        passage(content['writing'])
    else:
        raise ValueError(f'Unmapped verbal section: {key}')
(refs / 'verbal.md').write_text('\n\n'.join(guide) + '\n', encoding='utf8')


visual = '# NIL Visual Guideline 0.1 · Brandbook\n\n'
extra = {
    'logo-space': [data['cap']['space' + str(i)] for i in range(1, 4)],
    'logo-crimes': data['crimes'],
    'color-usage': '90% black / 10% green · ۹۰٪ سیاه و ۱۰٪ سبز',
    'typography-farsi': 'یکان‌بخ / YekanBakh',
    'typography-english': 'Mark Pro',
    'pattern-gradient': 'A1–A7', 'pattern-linear': 'B1–B3',
    'photography-rules': data['photoRules'],
    'photography-samples': data['cap']['ph'],
    'subbrand-business': '#54BFED', 'subbrand-experience': '#FF6E6E',
    'stationery-letterhead': data['cap']['noLh'],
    'stationery-envelope': data['cap']['noEnv'],
    'color-palette': [' / '.join(lines(c['n'])) + ' · ' + c['h'] + ' · RGB ' + c['r']
                      + (' · CMYK ' + c['c'] if 'c' in c else '') for c in data['colors']]
}
for key, value in data['sec'].items():
    if key.split('-')[0] in ('brand', 'element', 'skills', 'download'):
        continue
    visual += section(key, [value, extra.get(key, [])])
visual += section('Font license', data['sec']['download-font'])
(refs / 'visual.md').write_text(visual, encoding='utf8')

art = [p for group in ('logo', 'pattern', 'pictogram')
       for p in (site / 'dl' / group).glob('*.svg')]
art += list((site / 'img').glob('clear-*.svg'))
index = '# NIL artwork\n\nUse original SVGs. Files in img are measurement references only. Stationery and photos remain in the private brandbook.\n\n'
for source in sorted(art):
    target = skill / 'assets' / source.parent.name / source.name
    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_bytes(source.read_bytes())
    index += f'- [{source.stem}](../{target.relative_to(skill)})\n'
index += '\n## Fonts · فقط برای کارهای داخلی نیل\n\nDesktop: TTF and OTF. Web: WOFF2. Peyda is for business cards only.\n\n'
for folder, extension in [('dl/font', '*.ttf'), ('dl/font', '*.otf'), ('fonts', '*.woff2')]:
    for source in sorted((site / folder).glob(extension)):
        target = skill / 'assets/fonts' / source.name
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_bytes(source.read_bytes())
        index += f'- [{source.name}](../assets/fonts/{source.name})\n'
(refs / 'assets.md').write_text(index, encoding='utf8')

def build_pair(source, workflow, boundary, variant):
    entrypoint = (source / 'SKILL.md').read_text(encoding='utf8')
    start = entrypoint.index(workflow)
    end = entrypoint.index(boundary, start)
    claude = (root / 'tools/skill-instructions' / variant).read_text(encoding='utf8')
    entries = {'': entrypoint, '-claude': entrypoint[:start] + claude.rstrip() + '\n\n' + entrypoint[end:]}
    for suffix, instruction in entries.items():
        package = source.parent / (source.name + suffix + '.zip')
        with ZipFile(package, 'w') as archive:
            for path in sorted(skill.rglob('*')):
                relative = path.relative_to(skill)
                if suffix and relative.parts[0] == 'agents':
                    continue
                if path.is_file() and path.suffix in ('.md', '.yaml', '.svg', '.otf', '.ttf', '.woff2'):
                    entry = ZipInfo(f'{source.name}/{relative.as_posix()}')
                    entry.external_attr = 0o100644 << 16
                    if relative.name == 'SKILL.md':
                        data = instruction.encode('utf8')
                    elif relative.parts[0] == 'agents':
                        data = (source / relative).read_bytes()
                    else:
                        data = path.read_bytes()
                    archive.writestr(entry, data, compress_type=ZIP_DEFLATED)


build_pair(skill, '## Deliver the requested result', '## Choose the right context', 'claude.md')
build_pair(skill.parent / 'nil-brand-review', '## Review workflow', '## Evidence and scope', 'review-claude.md')
