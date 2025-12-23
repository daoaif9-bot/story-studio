document.addEventListener("DOMContentLoaded", () => {

  // -------------------------
  // TAB SWITCHING
  // -------------------------
  const buttons = document.querySelectorAll(".tab-nav button");
  const sections = document.querySelectorAll(".tab-content");

  buttons.forEach(button => {
    button.addEventListener("click", () => {
      const tab = button.getAttribute("data-tab");
      sections.forEach(section => {
        section.classList.toggle("active", section.id === tab);
      });
    });
  });


  // -------------------------
  // STORY BUILDER
  // -------------------------
  const continueBtn = document.getElementById("continueStoryBtn");
  const storyBox = document.getElementById("storyPrompt");
  const storyOutput = document.getElementById("storyOutput");

  continueBtn.addEventListener("click", () => {
    const subjects = ["She", "He", "They", "The cat", "A girl", "An explorer", "The robot"];
    const verbs = ["found", "entered", "discovered", "followed", "built", "opened", "touched"];
    const objects = ["a glowing door", "a secret tunnel", "a floating island", "a magical book", "a talking tree", "a rainbow bridge", "a crystal orb"];
    const endings = [
      "and everything changed.",
      "that led to a new world.",
      "filled with sparkling stars.",
      "where dreams could come true.",
      "guarded by a friendly dragon.",
      "that whispered ancient secrets.",
      "with music playing in the air."
    ];

    let paragraph = "";
    for (let i = 0; i < 3; i++) {
      const subject = subjects[Math.floor(Math.random() * subjects.length)];
      const verb = verbs[Math.floor(Math.random() * verbs.length)];
      const object = objects[Math.floor(Math.random() * objects.length)];
      const ending = endings[Math.floor(Math.random() * endings.length)];
      paragraph += `${subject} ${verb} ${object} ${ending} `;
    }

    storyBox.value += "\n\n" + paragraph.trim();

    const p = document.createElement("p");
    p.textContent = paragraph.trim();
    storyOutput.appendChild(p);
  });



  // -------------------------
  // WRITING SPACE: SAVE + CLEAR
  // -------------------------
  const writingArea = document.getElementById("writingArea");
  const saveWriting = document.getElementById("saveWriting");
  const clearWriting = document.getElementById("clearWriting");
  const saveMessage = document.getElementById("saveMessage");

  // Load saved writing
  if (localStorage.getItem("writingSpace")) {
    writingArea.value = localStorage.getItem("writingSpace");
  }

  saveWriting.addEventListener("click", () => {
    localStorage.setItem("writingSpace", writingArea.value);
    saveMessage.classList.remove("hidden");

    setTimeout(() => {
      saveMessage.classList.add("hidden");
    }, 1500);
  });

  clearWriting.addEventListener("click", () => {
    writingArea.value = "";
    localStorage.removeItem("writingSpace");
  });



  // -------------------------
  // ADD ILLUSTRATIONS
  // -------------------------
  const imageUpload = document.getElementById("imageUpload");
  const addImageBtn = document.getElementById("addImageBtn");
  const illustrationGallery = document.getElementById("illustrationGallery");

  addImageBtn.addEventListener("click", () => {
    const file = imageUpload.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function(e) {
      const imgContainer = document.createElement("div");
      imgContainer.classList.add("illustration");

      const img = document.createElement("img");
      img.src = e.target.result;

      imgContainer.appendChild(img);
      illustrationGallery.appendChild(imgContainer);
    };

    reader.readAsDataURL(file);
  });

});
