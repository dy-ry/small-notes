console.log("------------------------------------------");
console.log("---- *> Game Gunting, Batu, Kertas <* ----");
console.log("------------------------------------------");

const dataGame = [
    {name: "gunting"},//0
    {name: "batu"},//1
    {name: "kertas"}//2
];

function mulaiMain(dariPlayer){
    //untuk random data game dari sistem nya
    const dataRand = Math.floor(Math.random() * dataGame.length);
    switch(dataRand){
    case 0:
        dariSystem = "gunting";
        break;
    case 1:
        dariSystem = "batu";
        break;
    case 2:
        dariSystem = "kertas";
        break;
    default:
        dariSystem = "tidak ada";
    }


    if (dariPlayer === dariSystem){
    console.log(`(Anda-${dariPlayer}) x (PC-${dariSystem}) -> Hasil Seri`);
    } else if (
        (dariPlayer === 'batu' && dataRand === 0) ||//gunting
        (dariPlayer === 'gunting' && dataRand === 2) ||//kertas
        (dariPlayer === 'kertas' && dataRand === 1)//batu
    ) {
    console.log(`(Anda-${dariPlayer}) x (PC-${dariSystem}) -> Pemenang ${dariPlayer}`)
    }else {
    console.log(`(Anda-${dariPlayer}) x (PC-${dariSystem}) -> Pemenang ${dariSystem}`)
    }
}

mulaiMain('batu');