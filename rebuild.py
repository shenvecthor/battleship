"""Refresh the embedded offline copies of the editable game modules."""
import re
from pathlib import Path

BASE = Path(__file__).resolve().parent
GAME = BASE / 'index.html'


def embed(page, group, registry):
    folder = BASE / group
    entry = (folder / registry).read_text(encoding='utf-8')
    imports = dict(re.findall(r"^import (\w+) from '\./([\w-]+\.js)';", entry, re.M))
    match = re.search(r'export const ' + group.upper() + r'\s*=\s*\[([^\]]+)\]', entry)
    if not match:
        raise ValueError('Missing registry in ' + registry)
    keys = [k.strip() for k in match[1].split(',') if k.strip()]
    if not keys or len(set(keys)) != len(keys):
        raise ValueError('Check names in ' + registry)
    code = ''
    for key in keys:
        module = (folder / imports[key]).read_text(encoding='utf-8')
        if re.search(r'</script|^import ', module, re.I | re.M) or module.count('export default') != 1:
            raise ValueError('Expected a standalone default export in ' + imports[key])
        body = re.sub(r'/\*.*?\*/', '', module, flags=re.S).replace('export default', 'return')
        code += '  const ' + key + '=(()=>{' + body + '})();\n'
    code += '  return [' + ', '.join(keys) + '];\n'
    tag = group.title()
    start = 'function portable' + tag + '(){\n'
    i = page.index(start) + len(start)
    j = page.index('}\nasync function load' + tag + '(){', i)
    return page[:i] + code + page[j:]


if __name__ == '__main__':
    text = GAME.read_text(encoding='utf-8')
    text = embed(text, 'mods', 'index(1).js')
    text = embed(text, 'scenes', 'index.js')
    temp = GAME.with_suffix('.html.tmp')
    with temp.open('w', encoding='utf-8', newline='\n') as stream:
        stream.write(text)
    temp.replace(GAME)
    print('Offline modules updated in', GAME.name)

