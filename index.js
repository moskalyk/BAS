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

function encryptTime(msg, time, freqs, scalar = 1, version) {
    let encrypted = []
    const rawEnc = enc.encode(msg)
    
    for(let i = 0; i < freqs.length; i++){ // TODO: check for length match
        for(let j = 0; j < freqs[i].length; j++){
            if(Number(String(time)[j]) == freqs[i][j].charCodeAt(0)) throw new Error('bad password matchup')
        }
    }
    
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
                            if(flip) encrypted.push(0)
                            else encrypted.push(Math.floor(Math.random()*128))
                    }
                }
            }
            flip = false
        }
        encrypted.push(rawEnc[k])
    }
    
    const rawEnc2 = enc.encode(time)
    const timeString = String(time)
    // console.log('re',rawEnc2)
    let k = 0
    let j = 0;
    
        for(let w = 0; w < timeString.length; w++){ // length of passwords\
            j += Number(timeString[w])
            encrypted[j] = rawEnc2[k]
            k++
        }
    
    
    return encrypted
}

function encryptShared(msg, freqs, otherFreqs, scalar = 1, version) {
    let encrypted = []
    const rawEnc = enc.encode(msg[0])
    
    // check passwords don't align
    
    for(let i = 0; i < freqs.length; i++){ // TODO: check for length match
        for(let j = 0; j < freqs[i].length; j++){
            if(freqs[i][j] == otherFreqs[i][j]) throw new Error('bad password matchup')
        }
    }
    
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
                            if(flip) encrypted.push(0)
                            else encrypted.push(Math.floor(Math.random()*128))
                    }
                }
            }
            flip = false
        }
        encrypted.push(rawEnc[k])
    }
    
    // console.log(encrypted)
    const rawEnc2 = enc.encode(msg[1])
    // console.log('re',rawEnc2)
        let flip = false
        for(let w = 0; w < otherFreqs.length; w++){ // length of passwords

            if(typeof freqs[w] == 'number' && flip == false) {
                flip = true
            } 
            let k = 0;
            for(let i = 0; (typeof freqs[w] == 'number' ? i < scalar * otherFreqs[w] : i < scalar*otherFreqs[w].length) ; i++){ // size of password*2

                // if(i%freqs.length){
                    // for(let j = 0; j < scalar*freqs[i%freqs.length][i] || version != 1 && j < scalar*otherFreqs[i%freqs.length][i].charCodeAt(0); j++){
                            encrypted[otherFreqs[w][i].charCodeAt(0)] = rawEnc2[k]
                            // console.log(rawEnc2[k])
                    // }
                // }else {
                    // for(let j = 0; j < scalar*freqs[w].length || j < (scalar * freqs[w]); j++){
                    //         if(flip) encrypted.push(0)
                    //         else encrypted.push(Math.floor(Math.random()*128))
                    // }
                // }
            // flip = false
            k++
        }
        // encrypted.push(rawEnc[k])
    }
    
    
    
    return encrypted
}

function decryptShared(msg, freqs, otherFreqs, scalar = 1, version, timeout=1000) {
    let msgArr = []
    
    const ans = []
    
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
    
    ans.push(dec.decode(new Uint8Array(msgArr)).replaceAll(String.fromCharCode(0), ""))
    msgArr = []
    // console.log('seg', msg)
    for(let w = 0; w < otherFreqs.length; w++){
        // console.log(scalar*otherFreqs[w].length)
        for(let i = 0; i < otherFreqs[w].length; i++){
            // console.log(otherFreqs[w][i])
            // console.log(otherFreqs[w][i].charCodeAt(0))
            // console.log('char ', dec.decode(new Uint8Array(msg[otherFreqs[w][i].charCodeAt(0)-50])))
            msgArr.push(msg[otherFreqs[w][i].charCodeAt(0)])
        }
    }
    
    ans.push(dec.decode(new Uint8Array(msgArr)).replaceAll(String.fromCharCode(0), ""))

    return ans
}

function decryptTime(msg, time, freqs, scalar = 1, version, timeout=1000) {
    let msgArr = []
    
    const ans = []
    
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
    
    ans.push(dec.decode(new Uint8Array(msgArr)).replaceAll(String.fromCharCode(0), ""))
    msgArr = []
    
    // const rawEnc2 = enc.encode(time)
    const timeString = String(time)
    let k = 0
    console.log(timeString)
    let j = 0
    for(let w = 0; w < timeString.length; w++){ // length of passwords
        j += Number(timeString[w])
        msgArr.push(msg[j])
        console.log(Number(timeString[w]))
    }
    
    console.log(dec.decode(new Uint8Array(msgArr)))
        
    // // console.log('seg', msg)
    // for(let w = 0; w < freqs.length; w++){
    //     // console.log(scalar*otherFreqs[w].length)
    //     for(let i = 0; i < freqs[w].length; i++){
    //         // console.log(otherFreqs[w][i])
    //         // console.log(otherFreqs[w][i].charCodeAt(0))
    //         // console.log('char ', dec.decode(new Uint8Array(msg[otherFreqs[w][i].charCodeAt(0)-50])))
    //         msgArr.push(msg[otherFreqs[w][i].charCodeAt(0)])
    //     }
    // }
    
    ans.push(dec.decode(new Uint8Array(msgArr)).replaceAll(String.fromCharCode(0), ""))

    return ans
}

const memUsage = () => {
    for (const [key,value] of Object.entries(process.memoryUsage())){
        console.log(`Memory usage by ${key}, ${value/1000000}MB `)
    }
}

var lib = {
    encrypt: encrypt,
    encryptTime: encryptTime,
    decrypt: decrypt,
    decryptTime: decryptTime,
    encryptShared: encryptShared,
    decryptShared: decryptShared
}

class Bas {
  constructor() {
  }
}

Bas = Object.assign(Bas.prototype, lib);

module.exports = {
    memUsage,
    encrypt,
    decrypt,
    Bas
}
