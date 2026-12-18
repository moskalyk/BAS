const { Bas } = require('../')

;(() => {
    const freq1 = 'rnft.life'
    const freq12 = '0n0t0l0f'
    const freq2 = 'mys8p3rp@ssw0rd'
    const freq22 = '0y08030p0s0w0r0'
    
    const freq3 = 'n3r0'
    
    const message = 'nerds'
    
    const arrMicro = Bas.encrypt(message, [freq1, freq2])
    const decrypted = Bas.decrypt(arrMicro, [freq12, freq22])
    console.log(decrypted)

    const array3 = Bas.encrypt(decrypted, [freq1, freq2, freq3])
    const decrypted3 = Bas.decrypt(array3, [freq1, freq2, freq3])
    
    console.log(decrypted3)
    
    const arrSingular = Bas.encrypt(message, [freq1])
    const decrypted4 = Bas.decrypt(arrSingular, [freq1])
    console.log(decrypted4)
})()
