const pdfFileInput = document.getElementById("pdf-file");
const convertBtn = document.getElementById("convert-btn");
const imagesContainer = document.getElementById("images-container");

convertBtn.addEventListener("click", () => {
    const file = pdfFileInput.files[0];
    if (!file) {
        alert("Please select a PDF file.");
        return;
    }

    const fileReader = new FileReader();
    fileReader.onload = function() {
        const typedarray = new Uint8Array(this.result);

        pdfjsLib.getDocument(typedarray).promise.then(pdf => {
            imagesContainer.innerHTML = ""; // Clear previous images
            for (let i = 1; i <= pdf.numPages; i++) {
                pdf.getPage(i).then(page => {
                    const viewport = page.getViewport({ scale: 2 });
                    const canvas = document.createElement("canvas");
                    const context = canvas.getContext("2d");
                    canvas.width = viewport.width;
                    canvas.height = viewport.height;

                    const renderContext = {
                        canvasContext: context,
                        viewport: viewport
                    };

                    page.render(renderContext).promise.then(() => {
                        imagesContainer.appendChild(canvas);
                    });
                });
            }
        }).catch(err => {
            console.error(err);
            alert("Error reading PDF file.");
        });
    };

    fileReader.readAsArrayBuffer(file);
});
