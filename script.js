$(function () {
  let team = [
    { id: 1, name: "Alice", role: "Developer", email: "alice@example.com" },
    { id: 2, name: "Bob", role: "Designer", email: "bob@example.com" },
    { id: 3, name: "Charlie", role: "Manager", email: "charlie@example.com" },
    { id: 4, name: "Diana", role: "QA", email: "diana@example.com" },
    { id: 5, name: "Ethan", role: "DevOps", email: "ethan@example.com" },
    { id: 6, name: "Fiona", role: "HR", email: "fiona@example.com" },
    { id: 7, name: "George", role: "Support", email: "george@example.com" },
    { id: 8, name: "Hannah", role: "Intern", email: "hannah@example.com" }
  ];

  function renderTeam(list) {
    $("#staffCards").empty();
    list.forEach(member => {
      $("#staffCards").append(`
        <div class="card" data-id="${member.id}">
          <h3>${member.name}</h3>
          <p>${member.role}</p>
          <p>${member.email}</p>
          <span class="remove-link" data-id="${member.id}">Remove</span>
        </div>
      `);
    });
  }

  $("#searchInput").on("input", function () {
    const keyword = $(this).val().toLowerCase();
    const results = team.filter(m => m.name.toLowerCase().includes(keyword));
    renderTeam(results);
  });

  $("#staffCards").on("click", ".card", function (e) {
    if ($(e.target).hasClass("remove-link")) return;
    const id = $(this).data("id");
    const member = team.find(m => m.id === id);
    $("#staffInfo").html(`
      <h2>${member.name}</h2>
      <p>Position: ${member.role}</p>
      <p>Email: ${member.email}</p>
    `);
    $("#infoModal").fadeIn();
  });

  $("#closeInfo").on("click", function () {
    $("#infoModal").fadeOut();
  });

  $("#staffForm").on("submit", function (e) {
    e.preventDefault();
    const name = $("#staffName").val();
    const role = $("#staffPosition").val();
    const email = $("#staffContact").val();
    const nextId = team.length ? Math.max(...team.map(m => m.id)) + 1 : 1;
    team.push({ id: nextId, name, role, email });
    renderTeam(team);
    this.reset();
  });

  $("#staffCards").on("click", ".remove-link", function () {
    const id = $(this).data("id");
    team = team.filter(m => m.id !== id);
    renderTeam(team);
  });

  renderTeam(team);
});
