

function verificarHumor() {
            let humor =
            document.getElementById("humor").value;

            if (humor == "triste") {

                document.getElementById("resultado").innerHTML =
                "Ahh.. Que pena 😢";
            }

            else if (humor == "cansado") {

                document.getElementById("resultado").innerHTML =
                "Ahh.. tudo bem, tome um café ☕";

            }

            else if (humor == "com fome") {

                document.getElementById("resultado").innerHTML =
                "Hmm.. hora de rangar 🍆";

            }

            else {

                document.getElementById("resultado").innerHTML =
                "Interessante 🤔";

            }

        }