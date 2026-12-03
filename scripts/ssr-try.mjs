const m = await import(process.cwd() + '/dist-ssr/entry-server.js')
try { const h = await m.render('/light'); console.log('OK', h.length) }
catch (e) { console.log(String(e.stack).split('\n').slice(0, 4).join('\n')) }
