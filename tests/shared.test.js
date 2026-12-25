const { Bas } = require('../')

;(() => {
    const freq1 = 'hash0000'
    const freqA = 'timelock'
    const message = 'momentarily thought'
    const message1 = 'primes'
    
    const arr = Bas.encrypt(message, [freq1], 0.1, 1)
    const arrSharing = Bas.encryptShared([message, message1], [freq1], [freqA], 1, 1)
    
    console.log(arr)
    console.log(arrSharing)
    console.log('len',arrSharing.length)
    
    const decrypted = Bas.decryptShared(arrSharing, [freq1], [freqA], 1, 1)
    console.log(decrypted)
})()
