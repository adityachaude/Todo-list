const modal = document.getElementById("modal");
const openModal = document.getElementById("openModal");
const closeModal = document.getElementById("closeModal");
const cancelBtn = document.getElementById("cancelBtn");
const saveBtn = document.getElementById("saveBtn");
const todoList = document.getElementById("todoList");

// Open modal
openModal.onclick = () => modal.classList.remove("hidden");

// Close modal
closeModal.onclick = () => modal.classList.add("hidden");
cancelBtn.onclick = () => modal.classList.add("hidden");

// Save todo item
saveBtn.onclick = () => {
  const date = document.getElementById("date").value;
  const fullname = document.getElementById("fullname").value;
  const nickname = document.getElementById("nickname").value;

  if (!fullname || !date || !nickname) return;

  const li = document.createElement("li");
  li.className = "px-4 py-3 flex justify-between items-start";

  li.innerHTML = `
    <div>
      <p class="font-semibold text-slate-800">${fullname}</p>
      <p class="text-sm text-slate-500">${date} | ${nickname}</p>
    </div>

    <div class="relative flex items-start gap-3">

      <span class="hidden text-emerald-600">
        <i class="fa-solid fa-circle-check"></i>
      </span>

      <button class="ellipsis">
        <i class="fa-solid fa-ellipsis-vertical text-slate-500"></i>
      </button>

      <div
        class="menu hidden absolute left-full top-0 ml-2 w-40 rounded-md bg-white shadow-xl border z-30">

        <button
          class="markDone w-full px-4 py-2 text-left text-sm hover:bg-slate-100 flex items-center gap-2">
          <i class="fa-solid fa-check text-emerald-600"></i>
          Mark as Done
        </button>

        <div class="h-px bg-slate-200"></div>

        <button
          class="delete w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-slate-100 flex items-center gap-2">
          <i class="fa-solid fa-trash"></i>
          Delete
        </button>

      </div>
    </div>
  `;

  todoList.appendChild(li);
  modal.classList.add("hidden");

  document.getElementById("date").value = "";
  document.getElementById("fullname").value = "";
  document.getElementById("nickname").value = "";

  const ellipsis = li.querySelector(".ellipsis");
  const menu = li.querySelector(".menu");
  const doneIcon = li.querySelector("span");
  const markDone = li.querySelector(".markDone");
  
  ellipsis.onclick = () => {
    menu.classList.toggle("hidden");
  };

  li.querySelector(".markDone").onclick = () => {
    doneIcon.classList.remove("hidden");
    menu.classList.add("hidden");
    markDone.classList.add("hidden");
  };

  li.querySelector(".delete").onclick = () => {
    li.remove();
  };
};
