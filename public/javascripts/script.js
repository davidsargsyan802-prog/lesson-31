const modal = document.createElement('div');

modal.style.position = 'fixed';
modal.style.top = '0';
modal.style.left = '0';
modal.style.width = '100%';
modal.style.height = '100%';
modal.style.background = 'rgba(0,0,0,0.5)';
modal.style.display = 'none';
modal.style.justifyContent = 'center';
modal.style.alignItems = 'center';
modal.style.zIndex = '9999';

modal.innerHTML = `
    <div class="modal-box">
        <h2 id="m-title"></h2>

        <p id="m-body"></p>

        <div class="modal-footer">
            <span id="m-views"></span>

            <button id="closeModal">Close</button>
        </div>
    </div>
`;

document.body.appendChild(modal);

document.getElementById('closeModal').onclick = () => {
    modal.style.display = 'none';
};

document.querySelectorAll('.post-card').forEach(card => {
    card.style.cursor = "pointer";

    card.addEventListener('click', async () => {
        const title = card.querySelector('h3').innerText;
        const id = card.dataset.id;

        const res = await fetch(`/post/${id}`);
        const post = await res.json();

        document.getElementById('m-title').innerText = post.title;
        document.getElementById('m-body').innerText = post.body;
        document.getElementById('m-views').innerText =
        (post.viewedBy?.length || 0) + " views";

        modal.style.display = 'flex';
    });
});