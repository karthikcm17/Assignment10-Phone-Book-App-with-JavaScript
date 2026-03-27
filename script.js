let usercontainer = document.getElementById("users");
let allUsers = [];

fetch("https://fakestoreapi.com/users")
    .then(res => res.json())
    .then(data => {
        allUsers = data;
        displayUsers(allUsers);
    })
    .catch(err => {
        usercontainer.innerHTML = `<h4 class="text-danger text-center">Failed to load users</h4>`;
    });

function displayUsers(users) {

    if (users.length === 0) {
        usercontainer.innerHTML = `<h4 class="text-center text-danger">No Contacts Found</h4>`;
        return;
    }

    usercontainer.innerHTML = users.map(user => {

        let initials =
            user.name.firstname[0].toUpperCase() +
            user.name.lastname[0].toUpperCase();

        return `
        <div class="col-12 mb-3">
            <div class="card shadow border-0 p-3 d-flex flex-row align-items-center">

                <div class="avatar me-3">
                    ${initials}
                </div>

                <div class="flex-grow-1">
                    <h5 class="mb-1">
                        ${user.name.firstname.toUpperCase()} ${user.name.lastname.toUpperCase()}
                    </h5>
                    <p class="mb-1 text-muted">@${user.username}</p>
                    <p class="mb-1">📞 ${user.phone}</p>
                    <p class="mb-0">📧 ${user.email}</p>
                </div>

            </div>
        </div>
        `;
    }).join('');
}

function search() {
    let input = document.getElementById("input").value.trim().toLowerCase();

    if (input === "") {
        displayUsers(allUsers);
        return;
    }

    let filtered = allUsers.filter(user =>
        (user.name.firstname + " " + user.name.lastname).toLowerCase().includes(input)
    );
    displayUsers(filtered);
}