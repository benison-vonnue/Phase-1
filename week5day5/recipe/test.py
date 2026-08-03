import os;
for root, dirs, files in os.walk('.'):
    if 'node_modules' in dirs: dirs.remove('node_modules')
    if 'coverage' in dirs: dirs.remove('coverage')
    if 'dist' in dirs: dirs.remove('dist')
    if 'package-lock.json' in files: files.remove('package-lock.json')
    if 'test.py' in files: files.remove('test.py')
    level = root.replace('.', '', 1).count(os.sep)
    indent = '│  ' * (level)
    print(f'{indent}├── {os.path.basename(root)}/')
    sub_indent = '│  ' * (level + 1)
    for f in files: print(f'{sub_indent}├── {f}')