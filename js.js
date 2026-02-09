const userInfo = document.getElementById("users");
async function getUsers() {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    if (!response.ok) {
        console.log('can not fetch data');
    }
    const data = await response.json();
    data.forEach(user=>{
        const li = document.createElement('li');
        li.className = 'mb-4 mt-8';

        const userId = document.createElement('p');
        userId.textContent = 'id: ' + user.id;

        const username = document.createElement('p');
        username.textContent = 'username: ' + user.username;
        
        const name = document.createElement('p');
        name.textContent = 'name: ' + user.name;

        const email = document.createElement('p');
        email.textContent = 'Email: ' + user.email;

        const address = document.createElement('p');
        address.textContent = 'address: ' + 'street: ' + user.address.street + ', ' + 'suite: ' + user.address.suite + ', ' + 'city: ' + user.address.city + ', ' + 'zipcode: ' + user.address.zipcode;

        const phone = document.createElement('p');
        phone.textContent = 'phone: ' + user.phone;
        const website = document.createElement('p');
        website.textContent = 'website: ' + user.website;

        const company = document.createElement('p');
        company.textContent = 'company: ' + 'name: ' + user.company.name + ', ' + 'catchPhrase: ' + user.company.catchPhrase + ', ' + 'bs: ' + user.company.bs;

        li.appendChild(userId);
        li.appendChild(username);
        li.appendChild(name);
        li.appendChild(email);
        li.appendChild(address);
        li.appendChild(phone);
        li.appendChild(website);
        li.appendChild(company);
        userInfo.appendChild(li);
    })
    
}

getUsers();
