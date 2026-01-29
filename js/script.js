 const vigilantes = ["Ricardo", "Edson", "Irapuan"];
        let offsetSemana = 0;
        let offsetSabado = 0;
             let offsetDomingo = 0;

        // --- FUNÇÕES DE CONFIGURAÇÃO ---
        function abrirConfig() {
            document.getElementById('confSemana').value = offsetSemana;
            document.getElementById('confSabado').value = offsetSabado;
            document.getElementById('confDomingo').value = offsetDomingo;
            document.getElementById('modalConfig').style.display = 'flex';
        }

        function fecharConfig() {
            document.getElementById('modalConfig').style.display = 'none';
        }

        function fecharSeClicarFora(event) {
            if (event.target.id === 'modalConfig') fecharConfig();
        }

        function salvarConfig() {
            offsetSemana = parseInt(document.getElementById('confSemana').value);
            offsetSabado = parseInt(document.getElementById('confSabado').value);
            offsetDomingo = parseInt(document.getElementById('confDomingo').value);
            
            localStorage.setItem('offsetSemana', offsetSemana);
            localStorage.setItem('offsetSabado', offsetSabado);
            localStorage.setItem('offsetDomingo', offsetDomingo);
            
            fecharConfig();
            // Se já tiver uma tabela na tela, atualiza ela automaticamente
            if(document.getElementById('tabelaContainer').style.display === 'block') {
                gerarLista30Dias();
            }
        }

        function carregarConfigSalva() {
            if(localStorage.getItem('offsetSemana')) {
                offsetSemana = parseInt(localStorage.getItem('offsetSemana'));
                offsetSabado = parseInt(localStorage.getItem('offsetSabado'));
                offsetDomingo = parseInt(localStorage.getItem('offsetDomingo'));
            }
        }
        carregarConfigSalva();

        // --- LÓGICA DO ALGORITMO ---
        function gerarLista30Dias() {
            const inputData = document.getElementById('dataInput').value;
            const corpoTabela = document.getElementById('corpoTabela');
            const container = document.getElementById('tabelaContainer');

            if (!inputData) {
                // Vibração suave no celular para avisar erro (se suportado)
                if (navigator.vibrate) navigator.vibrate(50);
                alert("Por favor, selecione uma data!");
                return;
            }

            const dataBase = new Date('2026-01-01T12:00:00');
            const dataInicioUsuario = new Date(inputData + 'T12:00:00');

            let girosSemana = 0, girosSabado = 0, girosDomingo = 0;
            let cursorData = new Date(dataBase);

            while (cursorData < dataInicioUsuario) {
                let d = cursorData.getDay();
                if (d === 6) girosSabado++;
                else if (d === 0) girosDomingo++;
                else girosSemana++;
                cursorData.setDate(cursorData.getDate() + 1);
            }

            let html = "";
            let dataFutura = new Date(dataInicioUsuario);

            for (let i = 0; i < 30; i++) {
                let diaSemana = dataFutura.getDay();
                let classeCss = "";
                let nomeDia = "";
                let indexFinal = 0;

                if (diaSemana === 6) {
                    nomeDia = "SÁB"; // Abreviação para caber melhor no celular
                    classeCss = "sabado";
                    indexFinal = (girosSabado + offsetSabado) % 3;
                    girosSabado++;
                } else if (diaSemana === 0) {
                    nomeDia = "DOM";
                    classeCss = "domingo";
                    indexFinal = (girosDomingo + offsetDomingo) % 3;
                    girosDomingo++;
                } else {
                    const nomes = ["DOM", "SEG", "TER", "QUA", "QUI", "SEX", "SÁB"];
                    nomeDia = nomes[diaSemana];
                    indexFinal = (girosSemana + offsetSemana) % 3;
                    girosSemana++;
                }

                let v1 = vigilantes[(0 + indexFinal) % 3];
                let v2 = vigilantes[(1 + indexFinal) % 3];
                let v3 = vigilantes[(2 + indexFinal) % 3];

                let diaStr = String(dataFutura.getDate()).padStart(2, '0');
                let mesStr = String(dataFutura.getMonth() + 1).padStart(2, '0');

                html += `
                    <tr class="${classeCss}">
                        <td><strong>${diaStr}/${mesStr}</strong></td>
                        <td style="font-size:11px">${nomeDia}</td>
                        <td><strong style="color:#000">${v1}</strong></td>
                        <td style="color:#666">${v2}</td>
                        <td style="color:#999">${v3}</td>
                    </tr>
                `;

                dataFutura.setDate(dataFutura.getDate() + 1);
            }

            corpoTabela.innerHTML = html;
            container.style.display = "block";
            
            // Scroll suave até a tabela
            container.scrollIntoView({ behavior: 'smooth' });
        }