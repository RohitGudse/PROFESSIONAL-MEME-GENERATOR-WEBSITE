       const canvas = document.getElementById("canvas");
        const ctx = canvas.getContext("2d");

        const imageInput = document.getElementById("imageInput");
        const topTextInput = document.getElementById("topText");
        const bottomTextInput = document.getElementById("bottomText");
        const fontSizeInput = document.getElementById("fontSize");
        const textColorInput = document.getElementById("textColor");
        const downloadBtn = document.getElementById("downloadBtn");

        let image = new Image();
        let topTextY = 60;
        let bottomTextY = 0;
        let draggingText = null;

        // Load image
        imageInput.addEventListener("change", e => {
            const reader = new FileReader();
            reader.onload = () => {
                image.src = reader.result;
            };
            reader.readAsDataURL(e.target.files[0]);
        });

        image.onload = () => {
            canvas.width = image.width;
            canvas.height = image.height;
            bottomTextY = canvas.height - 30;
            drawMeme();
        };

        [topTextInput, bottomTextInput, fontSizeInput, textColorInput]
            .forEach(input => input.addEventListener("input", drawMeme));

        function drawMeme() {
            if (!image.src) return;

            ctx.clearRect(0, 0, canvas.width, canvas.height);
            ctx.drawImage(image, 0, 0);

            const fontSize = fontSizeInput.value;
            ctx.font = `${fontSize}px Impact`;
            ctx.textAlign = "center";
            ctx.fillStyle = textColorInput.value;
            ctx.strokeStyle = "black";
            ctx.lineWidth = 4;

            // Top text
            ctx.fillText(topTextInput.value, canvas.width / 2, topTextY);
            ctx.strokeText(topTextInput.value, canvas.width / 2, topTextY);

            // Bottom text
            ctx.fillText(bottomTextInput.value, canvas.width / 2, bottomTextY);
            ctx.strokeText(bottomTextInput.value, canvas.width / 2, bottomTextY);
        }

        // Drag text
        canvas.addEventListener("mousedown", e => {
            const y = e.offsetY;
            if (Math.abs(y - topTextY) < 30) draggingText = "top";
            else if (Math.abs(y - bottomTextY) < 30) draggingText = "bottom";
        });

        canvas.addEventListener("mousemove", e => {
            if (!draggingText) return;
            if (draggingText === "top") topTextY = e.offsetY;
            else bottomTextY = e.offsetY;
            drawMeme();
        });

        canvas.addEventListener("mouseup", () => draggingText = null);

        // Download
        downloadBtn.addEventListener("click", () => {
            const link = document.createElement("a");
            link.download = "meme.png";
            link.href = canvas.toDataURL("image/png");
            link.click();
        });
