const listings = [
    {
        title: "台北市信義區 2房1廳",
        desc: "近捷運，生活機能佳，附家具。",
        price: "NT$ 22,000/月",
        img: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80"
    },
    {
        title: "新北市板橋區 套房",
        desc: "交通便利，獨立衛浴，適合學生。",
        price: "NT$ 12,000/月",
        img: "https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=400&q=80"
    },
    {
        title: "台中市西屯區 3房2廳",
        desc: "大空間，附停車位，適合家庭。",
        price: "NT$ 28,000/月",
        img: "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=400&q=80"
    },
    {
        title: "高雄市左營區 雅房",
        desc: "環境安靜，近商圈，租金實惠。",
        price: "NT$ 8,500/月",
        img: "https://images.unsplash.com/photo-1523217582562-09d0def993a6?auto=format&fit=crop&w=400&q=80"
    }
];

function renderListings(list) {
    const container = document.getElementById('listings');
    container.innerHTML = '';
    list.forEach(item => {
        const div = document.createElement('div');
        div.className = 'listing';
        div.innerHTML = `
            <img src="${item.img}" alt="${item.title}">
            <h2>${item.title}</h2>
            <p>${item.desc}</p>
            <div class="price">${item.price}</div>
        `;
        container.appendChild(div);
    });
}

function searchListings() {
    const keyword = document.getElementById('search').value.trim();
    if (!keyword) {
        renderListings(listings);
        return;
    }
    const filtered = listings.filter(item =>
        item.title.includes(keyword) ||
        item.desc.includes(keyword)
    );
    renderListings(filtered);
}

document.addEventListener('DOMContentLoaded', () => {
    renderListings(listings);
    document.getElementById('search').addEventListener('keydown', e => {
        if (e.key === 'Enter') searchListings();
    });
});
