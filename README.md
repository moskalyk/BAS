# brownian-array-security (BAS encryption)
BAS encryption works by splicing together a shared password transported via a p2p protocol network, then woven together to create random pads in an array for a complete array assemblage of encryption and decryption

## use case
place a data blob somewhere public and verify a source of origin from BAS decrypts to a target value

original    : mymessage
padded      : m0000y111111111111111m0000000e111111s000000000000000s1111111a00000000g1111111111e
text encoded: ......
encrypted   : [1,5,42,5,1,45,5,15,76,5,1,55,56,61,5,526,5,7,1,65,1,5,65,6,1, etc.]

## features
- pad scalars: scale the padding array by a scalar to use more space and create better security
- threshold: pass the length of password and message length to additional participants to retract a password
- steganography: [example to](./example/steganography) parse an image and recover a bas signature from clicking on parts of the image [like a password](https://github.com/moskalyk/vfaas-non-fungible--password), to later be computed by a single password versus using 2 at once
- shared signature (pseudo): if signatures require the fact that they need to share from a single location or to save data bandwidth, you can splice multiple passwords for a signature of 2 messages

### example

```js
const basArr = encrypt(message, [frequencyPassword1, frequencyPassword2], 1)
decrypt(basArr, [frequencyPassword1, frequencyPassword2], 1)
```

### example: adding passwords / users

```js
const { Bas } = require('../')

;(async () => {
    const freq1 = 'rnft.life'
    const freq2 = 'mys8p3rp@ssw0rd'
    
    const freq3 = 'n3r0'
    
    const message = 'nerds'
    
    const arrMicro = Bas.encrypt(message, [freq1, freq2])
    const decrypted = Bas.decrypt(arrMicro, [freq1, freq2])
    
    const array3 = Bas.encrypt(decrypted, [freq1, freq2, freq3])
    const decrypted3 = Bas.decrypt(array3, [freq1, freq2, freq3])
    
    console.log(decrypted3)
})()
```

### example: interactive threshold

the basic premise is that the length of passwords and prior passwords are used to have messages undone, then redone with partial passwords, where certain signature windows align. kinda like crispr passwords, except part of the password is an input js function to repurpose and spread your original passwords to blank spaces.

```
const { Bas } = require('../')

const memPassFuncRev = (_) => {
  return [_[0].split("").reverse().join(""), _[1]]
}

;(async () => {
    const pass1 = 'nero'
    const pass2 = 'mosk'
    
    const message = 'swerve'
    const version = 1 // backward compatability
    
    const scalar = 1
    
    const arr = Bas.encrypt(message, [pass1, pass2], scalar)
    const two = Bas.encrypt('swerve', [pass1.length, 'mosk'],1)
    let count = 0;
    
    for(let i = 0; i < arr.length; i++) {
        if(arr[i] == two[i]){ // i can do probabilities
            count ++
        }
    }

    if(count >= msg.length){
        const three = Bas.encrypt('swerve', [memPassFuncRev(['nero'])[0], 'mosk'], 1) // (and back to the middle of hyperlocal nowhere)
        console.log('new pass')
        const decThree = Bas.decrypt(three, [memPassFuncRev(['nero'])[0], 'mosk'], 1)
        console.log(decThree  ==  message) // true
    } else {
        console.log('do not align')
    }
})()
    
```

#### scalr of 1
```
this is a password
this is a 2nd password

my test message

encrypted array: Memory usage by heapUsed, 2.518616MB 
encrypted array of size: 53895
encrypt time: 0.0066 seconds
decrypt time: 0.0117 seconds

```

#### scalar of 501
```
this is a password
this is a 2nd password

my test message

before
Memory usage by heapUsed, 4.018464MB 

after
encrypted array: Memory usage by heapUsed, 459.572016MB 
encrypted array of size: 27745395
encrypt time: 0.98 seconds
decrypt time: 3.16 seconds
```
