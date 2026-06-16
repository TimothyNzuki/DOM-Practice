const button = document.getElementById("btn");
const tittle = document.getElementById("title");

/*button.addEventListener("click", () => {
  tittle.innerText = "Hello World!";
  tittle.style.color = "blue";
});

function changeText() {
  button.addEventListener("click", () => {
    tittle.innerText = "Hello World!";
    tittle.style.color = "blue";
  });
}

changeText();

const array = ["Hi Nzuki!", "Hi Myles", "Hi Soniah"];

const arrayColor = ["green", "blue", "purple"];

button.addEventListener("click", () => {
  tittle.innerText = array[1];
  tittle.style.color = arrayColor[2];
});

button.addEventListener("click", () => {
  tittle.innerText = http: //192.168.1.72:4000/hello
})

document.getElementById("btn").addEventListener("click", async () => {
  try {
    const response = await fetch("http://192.168.1.72:4000/hello");
    const data = await response.json();

    const name = document.getElementById("title");
    name.innerText = data.text;
    name.style.color = data.color;
  } catch (error) {
    console.log("Error fetching the data:", error);
  }
});*/

const kichwa = document.getElementById("title");

document.getElementById("btn").addEventListener("click", async () => {
  try {
    const response = await fetch("http://192.168.1.72:4000/hellos");
    const users = await response.json();

    // get the ordered list
    const list = document.getElementById("userList");

    // clear anything in the list
    list.innerHTML = "";

    // loop thru the array of users
    users.forEach((user) => {
      const li = document.createElement("li");
      li.textContent = user.text;
      li.style.color = user.color;
      list.appendChild(li);
      //kichwa.innerText = variable;
    });
  } catch (error) {
    console.log("Error fetching the data:", error);
  }
});
