# قاعدة «وصل جديد» الدايمة (2026-12-27)

- script.js: new = catalog flag | new-first sort in sections/all | NEW24 retired
- en.js: new = catalog flag | new-first sort in sections/all | NEW24 retired
- generator: keeps new flag from catalog.json
- script.js v38->v39 in 15 files (15 refs)
- en.js v24->v25 in 19 files (19 refs)
- sw.js -> dg-v68
- catalog models=992 new=152
- script.js: NEW24[ left=0 | new-first sort=3 | normalize=2
- en.js: NEW24[ left=0 | new-first sort=3 | rawNew new-only=True
- generator: NEW24 pop gone=True | keeps flag=True
- files still using NEW24[: ['./tools/newin_rule.py', './tools/audit_fix2_2026_12_19.py']
- catalog new-first violations: []
