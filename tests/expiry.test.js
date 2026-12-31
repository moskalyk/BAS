// [first @ A, second, third, fourth] -> sig and array of lengths (hints) (prune)
// length [second @ B, 6, fourth @ d] -> partial match -> repurpose replace with custom function
const { Bas, memUsage } = require('../')

// connected users
const enc = new TextEncoder()
const dec = new TextDecoder()

function decrypt(msg, freqs, scalar = 1, version, timeout=1000) {
    let msgArr = []
    
    let g = 0;
    let f = 0;

    while(g<timeout){

        for(let w = 0; w < freqs.length; w++){
            for(let i = 0; i < scalar*freqs[w].length; i++){
                if(i%freqs.length){
                    for(let j = 0; j < scalar*freqs[i%freqs.length][i] || version != 1 && j < scalar*freqs[i%freqs.length][i].charCodeAt(0); j++){
                        f++
                    }
                } else {
                    for(let j = 0; j < scalar*freqs[w].length; j++){
                        f++
                    }
                }
            }
        }
        g++
        msgArr.push(msg[f++])
    }

    return dec.decode(new Uint8Array(msgArr)).replaceAll(String.fromCharCode(0), "")
}


function encrypt(msg, freqs, scalar = 1, version) {
    let encrypted = []
    const rawEnc = enc.encode(msg)
    
    for(let k = 0; k < rawEnc.length; k++){ // size of message
        let flip = false
        for(let w = 0; w < freqs.length; w++){ // length of passwords

            if(typeof freqs[w] == 'number' && flip == false) {
                flip = true
            } 

            for(let i = 0; (typeof freqs[w] == 'number' ? i < scalar * freqs[w] : i < scalar*freqs[w].length) ; i++){ // size of password*2
                if(i%freqs.length){
                    for(let j = 0; j < scalar*freqs[i%freqs.length][i] || version != 1 && j < scalar*freqs[i%freqs.length][i].charCodeAt(0); j++){
                            encrypted.push(Math.floor(Math.random()*128))
                    }
                }else {
                    for(let j = 0; j < scalar*freqs[w].length || j < (scalar * freqs[w]); j++){
                                                // console.log('else')
                            if(flip) encrypted.push(0)
                            else encrypted.push(Math.floor(Math.random()*128))
                    }
                }
            }
            flip = false
        }
        encrypted.push(rawEnc[k])
    }
    
    return encrypted
}

const message = 'my_message'
const message1 = 'message'

const freq1 = 'rnft.leaf'
const freqA = 'noop_goop'
    

const wait = (ms) => new Promise((res) => setTimeout(res,ms))
const then = Date.now() + 1000*3

console.log(then)

const arrSharing = Bas.encryptTime([message], then, [freq1, freqA], 1, 1)
console.log(arrSharing);


    
(async () => {
    console.log('before')
    await wait(1000)
    console.log(Date.now())
    const decrypted1 = Bas.decryptTime(arrSharing, then, [freq1, freqA], 1, 1)
    console.log('d1',decrypted1);
    
    const decrypted2 = Bas.decryptTime(arrSharing, Date.now(), [freq1, freqA], 1, 1)
    console.log('d2',decrypted2);
    console.log('after')
})()

