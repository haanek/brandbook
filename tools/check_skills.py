"""Offline release checks. No model calls or file uploads."""
from pathlib import Path
from zipfile import ZipFile
import re
import subprocess
import json

root = Path(__file__).resolve().parents[1]
rows = json.loads(subprocess.check_output([
    'node', '-e', "global.window={};require('./site/js/content.js');console.log(JSON.stringify(window.T.skills.rows))"
], cwd=root))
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
            if shared is None:
                shared = files
            assert files == shared
            variants.append(instructions)
    assert variants[0] != variants[1]
    boundary = '## Evidence and scope' if name.endswith('review') else '## Choose the right context'
    assert variants[0].split(boundary)[1] == variants[1].split(boundary)[1]
    print(name, 'OK', len(shared), 'shared resources')
