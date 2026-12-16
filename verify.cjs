const fs=require('fs'),crypto=require('crypto')
for(const [file,sha] of Object.entries(process.argv.includes('--ubuntu')?{
 'app.asar':'e769fb9a30010b54ea2970c68f47ce470d94069bf790e262be9789eb51a3b5ea',
 'webapp.asar':'6044ae62ad38774262cc3802bfb045215cbdfc4fefd0e16e14d195702677b63e'
}:{
 'app.asar':'4225ee68b50d30f460346a3e965ad99814b4c04bb6eff7f99ba91e80ebe6ca04',
 'webapp.asar':'f3a5b23b18bd183949a1b66dc06c2e8e00c90654afc7fa35582b458a0466df14'
}))if(crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex')!==sha)throw Error('Wrong Element build: '+file)
