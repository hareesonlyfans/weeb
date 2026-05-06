function showTab(id){
    document.querySelectorAll(".tab").forEach(t=>t.classList.remove("active"));
    document.getElementById(id).classList.add("active");
}

function copyLink() {
  const link = document.getElementById("webLink");
  link.select();
  document.execCommand("copy");
  alert("Link berhasil di-copy!");
}