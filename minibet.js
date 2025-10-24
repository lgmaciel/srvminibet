const btResposta = document.querySelector("#bt-resposta");
btResposta.addEventListener("click", ()=>{
    fetch("jogo0.json")
    .then(resp=>resp.json())
    .then(jogo=>{
            let htmlResposta = `
                <div>                    
                ${jogo.timeA.nome} ${jogo.timeA.gols} X  ${jogo.timeB.gols} ${jogo.timeB.nome}
                </div>
            `;

            if(jogo.vencedor === "empate") {
                htmlResposta +=`                        
                    <div><strong>Empatou</strong></div>
                    `;                
            } else {
                htmlResposta += `
                    <div><strong>${jogo.vencedor.nome}</strong> venceu!</div>
                    `;
            }
                        
            document.querySelector("#resposta")
                .innerHTML = htmlResposta            
        }
    )
})

