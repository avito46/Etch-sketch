const container = document.getElementById("container");
const resizeBtn = document.getElementById("resizeBtn");
const clearBtn = document.getElementById("clearBtn");

function randomColor()
{
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);

    return `rgb(${r}, ${g}, ${b})`;
}

function createGrid(size)
{
    container.innerHTML = "";

    const squareSize = 960 / size;

    for(let i = 0; i < size * size; i++)
    {
        const square = document.createElement("div");

        square.classList.add("square");

        square.style.width = `${squareSize}px`;
        square.style.height = `${squareSize}px`;

        square.dataset.opacity = 0;

        square.addEventListener("mouseover", () =>
        {
            let opacity = Number(square.dataset.opacity);

            opacity += 0.1;

            if(opacity > 1)
            {
                opacity = 1;
            }

            square.dataset.opacity = opacity;

            square.style.backgroundColor = randomColor();
            square.style.opacity = opacity;
        });

        container.appendChild(square);
    }
}

resizeBtn.addEventListener("click", () =>
{
    let size = prompt(
        "Enter number of squares per side (1 - 100)"
    );

    if(size === null)
    {
        return;
    }

    size = Number(size);

    if(isNaN(size) || size < 1)
    {
        alert("Please enter a valid number.");
        return;
    }

    if(size > 100)
    {
        size = 100;
    }

    createGrid(size);
});

clearBtn.addEventListener("click", () =>
{
    const squares = document.querySelectorAll(".square");

    squares.forEach(square =>
    {
        square.style.backgroundColor = "white";
        square.style.opacity = 1;
        square.dataset.opacity = 0;
    });
});

createGrid(16);