const fs=require('fs'),crypto=require('crypto')
for(const [file,sha] of Object.entries({
 'app.asar':'e769fb9a30010b54ea2970c68f47ce470d94069bf790e262be9789eb51a3b5ea',
 'webapp.asar':'6044ae62ad38774262cc3802bfb045215cbdfc4fefd0e16e14d195702677b63e'
}))if(crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex')!==sha)throw Error('Wrong Element build: '+file)
