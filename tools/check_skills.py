"""Offline release checks. No model calls or file uploads."""
from pathlib import Path
from zipfile import ZipFile
import re
import subprocess
import json

root = Path(__file__).resolve().parents[1]
source = json.loads(subprocess.check_output([
    'node', '-e', "global.window={};require('./site/js/content.js');require('./site/js/verbal.js');console.log(JSON.stringify(window.T))"
], cwd=root))
rows = source['skills']['rows']


def verify_copy(value, reference):
    if isinstance(value, str):
        assert value in reference, value[:80]
    elif isinstance(value, list):
        for item in value:
            verify_copy(item, reference)
    elif isinstance(value, dict):
        for item in value.values():
            verify_copy(item, reference)


shared = None
for row in rows:
    name = row['ChatGPT'].removesuffix('.zip')
    variants = []
    for platform in ['ChatGPT', 'Claude']:
        with ZipFile(root / 'skills' / row[platform]) as z:
            assert z.testzip() is None
            assert all(p.startswith(name + '/') and '..' not in p.split('/') for p in z.namelist())
            files = {p.split('/', 1)[1]: z.read(p) for p in z.namelist()}
            assert len(files) == len(z.namelist())
            instructions = files.pop('SKILL.md').decode()
            assert instructions.startswith(f'---\nname: {name}\n')
            for link in re.findall(r'\]\((references/[^)]+)\)', instructions):
                assert link in files, link
            meta = files.pop('agents/openai.yaml', None)
            assert bool(meta) == (platform == 'ChatGPT')
            if meta:
                assert row['name'] in meta.decode()
            assert sum(p.startswith('assets/fonts/') for p in files) == 50
            for chapter in ('guardrails', 'verbal'):
                path = f'references/{chapter}.md'
                assert path in instructions
                assert files[path] == (root / 'skills/nil-brand-core' / path).read_bytes()
            if shared is None:
                shared = files
            assert files == shared
            variants.append(instructions)
    assert variants[0] != variants[1]
    boundary = '## Evidence and scope' if name.endswith('review') else '## Choose the right context'
    assert variants[0].split(boundary)[1] == variants[1].split(boundary)[1]
    print(name, 'OK', len(shared), 'shared resources')

guard = shared['references/guardrails.md'].decode()
verbal = shared['references/verbal.md'].decode()
assert re.findall(r'^### G(\d+)', guard, re.M) == [f'{i:02}' for i in range(1, 13)]
for key in ('intro', 'introEn'):
    verify_copy(source['guardrails'][key], guard)
for area in source['guardrails']['areas']:
    verify_copy([area['id'], area['t']['fa'], area['headingEn'], area['rules'], area['rulesEn']], guard)
v = source['verbal']
verify_copy({k: x for k, x in v.items() if k != 'contents'}, verbal)
assert len(v['tone']['channels']) == 6
for profile in [v['tone']['default'], *v['tone']['channels']]:
    assert len(profile['axes']) == 4
    for axis in profile['axes']:
        assert axis.count('●') == 1 and axis.count('○') == 4
    if 'examples' in profile:
        assert len(profile['examples']) == 4
        for i, example in enumerate(profile['examples']):
            assert example.startswith('این‌طور ننویسیم:' if i % 2 else 'این‌طور بنویسیم:')
print('Verified guardrails and verbal source text, profiles and example pairs')
