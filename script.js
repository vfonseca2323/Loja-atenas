'use strict';

const products = [
    { id: 1, name: 'Vestido Satin Midi', price: 259.90, img: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?q=80&w=300&h=400&fit=crop', badge: 'Novo', category: 'Vestidos' },
    { id: 12, name: 'Vestido Longo Estampado', price: 289.00, img: 'https://images.unsplash.com/photo-1572804013309-08ab4eb8e3a2?q=80&w=300&h=400&fit=crop', category: 'Vestidos' },
    { id: 20, name: 'Vestido Tubinho Preto', price: 199.90, img: 'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?q=80&w=300&h=400&fit=crop', category: 'Vestidos' },
    { id: 2, name: 'Blazer Alfaiataria Cream', price: 389.00, img: 'https://images.unsplash.com/photo-1591085686350-798c0f9faa7f?q=80&w=300&h=400&fit=crop', category: 'Blazers & Casacos' },
    { id: 6, name: 'Jaqueta Puffer Preta', price: 450.00, img: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=300&h=400&fit=crop', category: 'Blazers & Casacos' },
    { id: 14, name: 'Cardigan Alongado', price: 145.00, img: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?q=80&w=300&h=400&fit=crop', category: 'Blazers & Casacos' },
    { id: 16, name: 'Blazer Tweed', price: 410.00, img: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=300&h=400&fit=crop', badge: 'Novo', category: 'Blazers & Casacos' },
    { id: 4, name: 'Calça Pantalona Linho', price: 220.00, img: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=300&h=400&fit=crop', category: 'Calças & Bottons' },
    { id: 8, name: 'Saia Plissada Midi', price: 159.00, img: 'https://images.unsplash.com/photo-1582142306909-195724d33ffc?q=80&w=300&h=400&fit=crop', badge: 'Novo', category: 'Calças & Bottons' },
    { id: 9, name: 'Macacão Alfaiataria', price: 320.00, img: 'https://images.unsplash.com/photo-1485230822600-b61cbdbd4706?q=80&w=300&h=400&fit=crop', category: 'Calças & Bottons' },
    { id: 13, name: 'Shorts Jeans Cintura Alta', price: 110.00, img: 'https://images.unsplash.com/photo-1591369822096-114eff54c153?q=80&w=300&h=400&fit=crop', badge: 'Sale', category: 'Calças & Bottons' },
    { id: 17, name: 'Calça Mom Jeans', price: 179.90, img: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=300&h=400&fit=crop', category: 'Calças & Bottons' },
    { id: 5, name: 'Cropped Tricot', price: 129.90, img: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=300&h=400&fit=crop', badge: 'Sale', category: 'Blusas & Tops' },
    { id: 7, name: 'Camisa Seda Off-White', price: 189.90, img: 'https://images.unsplash.com/photo-1598554747436-c9293d6a588f?q=80&w=300&h=400&fit=crop', category: 'Blusas & Tops' },
    { id: 10, name: 'Blusa Gola Alta Canelada', price: 89.90, img: 'https://images.unsplash.com/photo-1605763200125-9a844da0dfd8?q=80&w=300&h=400&fit=crop', category: 'Blusas & Tops' },
    { id: 15, name: 'Top Faixa Estruturado', price: 65.00, img: 'https://images.unsplash.com/photo-1502716119720-1232de102029?q=80&w=300&h=400&fit=crop', category: 'Blusas & Tops' },
    { id: 3, name: 'Bolsa Couro Minimal', price: 195.00, img: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=300&h=400&fit=crop', category: 'Acessórios & Calçados' },
    { id: 11, name: 'Cinto Couro Fivela Dourada', price: 75.00, img: 'https://images.unsplash.com/photo-1553531580-652231dae097?q=80&w=300&h=400&fit=crop', category: 'Acessórios & Calçados' },
    { id: 18, name: 'Bota Cano Curto Couro', price: 299.00, img: 'https://images.unsplash.com/photo-1608256246200-53e635b5b65f?q=80&w=300&h=400&fit=crop', category: 'Acessórios & Calçados' },
    { id: 19, name: 'Óculos de Sol Vintage', price: 120.00, img: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=300&h=400&fit=crop', badge: 'Sale', category: 'Acessórios & Calçados' }
];

let cart = JSON.parse(localStorage.getItem('cartAtenas')) || [];
let loggedIn = localStorage.getItem('userAtenas') || false;


function showToast(message) {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => toast.remove(), 4000);
}


let currentFontSize = 16;
document.getElementById('btnIncreaseFont').addEventListener('click', () => {
    if (currentFontSize < 24) currentFontSize += 2;
    document.documentElement.style.setProperty('--font-base', currentFontSize + 'px');
});

document.getElementById('btnDecreaseFont').addEventListener('click', () => {
    if (currentFontSize > 12) currentFontSize -= 2;
    document.documentElement.style.setProperty('--font-base', currentFontSize + 'px');
});

document.getElementById('btnToggleTheme').addEventListener('click', () => {
    const html = document.documentElement;
    if (html.getAttribute('data-theme') === 'dark') {
        html.removeAttribute('data-theme');
    } else {
        html.setAttribute('data-theme', 'dark');
    }
});


function renderProducts() {
    const mainContainer = document.getElementById('produtos');
    let htmlContent = '';
    
    const categorias = [];
    products.forEach(p => {
        if (!categorias.includes(p.category)) categorias.push(p.category);
    });

    categorias.forEach(categoria => {
        htmlContent += `<h2 class="section-title" style="margin-top: 50px;">${categoria}</h2><div class="product-grid">`;
        products.filter(p => p.category === categoria).forEach(p => {
            const badgeHTML = p.badge ? `<div class="badge">${p.badge}</div>` : '';
            htmlContent += `
                <div class="product-card">
                    ${badgeHTML}
                    <div class="product-img">
                        <img src="${p.img}" alt="${p.name}" onerror="this.onerror=null; this.src='https://placehold.co/300x400/eeeeee/333333?text=Foto+Indisponível';">
                    </div>
                    <h3>${p.name}</h3>
                    <p class="price">R$ ${p.price.toFixed(2).replace('.', ',')}</p>
                    <button class="btn-add" onclick="window.addToCart(${p.id})">Adicionar ao Carrinho</button>
                </div>
            `;
        });
        htmlContent += '</div>';
    });
    mainContainer.innerHTML = htmlContent;
}


window.addToCart = function(id) {
    const product = products.find(p => p.id === id);
    cart.push(product);
    updateCart();
    showToast(`🛒 ${product.name} adicionado!`);
};

window.removeFromCart = function(index) {
    cart.splice(index, 1);
    updateCart();
};

function updateCart() {
    localStorage.setItem('cartAtenas', JSON.stringify(cart));
    document.getElementById('cartCount').textContent = cart.length;
    
    const cartItemsDiv = document.getElementById('cartItems');
    cartItemsDiv.innerHTML = '';
    let total = 0;

    if (cart.length === 0) {
        cartItemsDiv.innerHTML = '<p style="text-align:center; color:#666;">Seu carrinho está vazio.</p>';
    } else {
        cart.forEach((item, index) => {
            total += item.price;
            cartItemsDiv.innerHTML += `
                <div class="cart-item">
                    <span>${item.name}</span>
                    <div>
                        <span style="margin-right: 15px;">R$ ${item.price.toFixed(2).replace('.', ',')}</span>
                        <button onclick="window.removeFromCart(${index})">X</button>
                    </div>
                </div>
            `;
        });
    }
    document.getElementById('totalPrice').textContent = total.toFixed(2).replace('.', ',');
}


function checkAuth() {
    const userArea = document.getElementById('userArea');
    if (loggedIn) {
        userArea.textContent = `👤 Olá, ${loggedIn} (Sair)`;
    } else {
        userArea.textContent = '👤 Login';
    }
}

document.getElementById('userArea').addEventListener('click', () => {
    if (loggedIn) {
        localStorage.removeItem('userAtenas');
        loggedIn = false;
        checkAuth();
        showToast("Você saiu da sua conta.");
    } else {
        document.getElementById('loginModal').style.display = 'flex';
    }
});

document.getElementById('tabLogin').addEventListener('click', () => {
    document.getElementById('formLogin').style.display = 'block';
    document.getElementById('formRegister').style.display = 'none';
    document.getElementById('tabLogin').classList.add('active');
    document.getElementById('tabRegister').classList.remove('active');
});

document.getElementById('tabRegister').addEventListener('click', () => {
    document.getElementById('formLogin').style.display = 'none';
    document.getElementById('formRegister').style.display = 'block';
    document.getElementById('tabLogin').classList.remove('active');
    document.getElementById('tabRegister').classList.add('active');
});


document.getElementById('regPhone').addEventListener('input', e => {
    let rawValue = e.target.value;
    
    if (rawValue.startsWith('(+55)')) {
        rawValue = rawValue.substring(5);
    }
    
    let val = rawValue.replace(/\D/g, ''); 
    
    if (val.length === 0) {
        e.target.value = '';
    } else if (val.length <= 2) {
        e.target.value = `(+55)${val}`;
    } else {
        e.target.value = `(+55)${val.substring(0,2)}-${val.substring(2,11)}`;
    }
});

document.getElementById('regCEP').addEventListener('input', e => {
    let val = e.target.value.replace(/\D/g, '');
    e.target.value = val.length > 5 ? `${val.substring(0,5)}-${val.substring(5,8)}` : val;

    if (val.length === 8) {
        fetch(`https://viacep.com.br/ws/${val}/json/`)
            .then(res => res.json())
            .then(data => {
                if (!data.erro) {
                    document.getElementById('regRua').value = data.logradouro;
                    document.getElementById('regBairro').value = data.bairro;
                    document.getElementById('regCidade').value = data.localidade;
                    document.getElementById('regUF').value = data.uf;
                    showToast("📍 Endereço preenchido!");
                }
            }).catch(() => showToast("⚠️ Erro ao buscar CEP."));
    }
});

function validaCPF(cpfInput) {
    let cpf = cpfInput.replace(/\D/g, '');
    if (cpf.length !== 11 || /^(.)\1+$/.test(cpf)) return false;
    let soma = 0, resto;
    for (let i = 1; i <= 9; i++) soma += parseInt(cpf.substring(i-1, i)) * (11 - i);
    resto = (soma * 10) % 11;
    if (resto === 10 || resto === 11) resto = 0;
    if (resto !== parseInt(cpf.substring(9, 10))) return false;
    soma = 0;
    for (let i = 1; i <= 10; i++) soma += parseInt(cpf.substring(i-1, i)) * (12 - i);
    resto = (soma * 10) % 11;
    if (resto === 10 || resto === 11) resto = 0;
    return resto === parseInt(cpf.substring(10, 11));
}

document.getElementById('doRegister').addEventListener('click', () => {
    const nome = document.getElementById('regNome').value.trim();
    const cpf = document.getElementById('regCPF').value;
    const user = document.getElementById('regUser').value.trim();
    const pass = document.getElementById('regPass').value;
    const passConfirm = document.getElementById('regPassConfirm').value;

    const regexLetras = /^[a-zA-ZáàâãéèêíïóôõöúçñÁÀÂÃÉÈÊÍÏÓÔÕÖÚÇÑ\s]+$/;

    if (nome.length < 15 || nome.length > 80 || !regexLetras.test(nome)) return showToast("⚠️ Nome deve ter entre 15 e 80 letras.");
    if (!validaCPF(cpf)) return showToast("⚠️ CPF inválido.");
    if (user.length < 6) return showToast("⚠️ Login mínimo de 6 letras.");
    if (pass.length < 8) return showToast("⚠️ Senha mínima de 8 caracteres.");
    if (pass !== passConfirm) return showToast("⚠️ Senhas não coincidem.");

    localStorage.setItem('userAtenas', user);
    localStorage.setItem('userPassAtenas', pass); 
    loggedIn = user;
    checkAuth();
    document.getElementById('loginModal').style.display = 'none';
    showToast(`✅ Bem-vindo(a), ${nome.split(' ')[0]}!`);
});

document.getElementById('doLogin').addEventListener('click', () => {
    const user = document.getElementById('loginUser').value.trim();
    const pass = document.getElementById('loginPass').value.trim();
    if (user === localStorage.getItem('userAtenas') && pass === localStorage.getItem('userPassAtenas')) {
        loggedIn = user;
        checkAuth();
        document.getElementById('loginModal').style.display = 'none';
        showToast(`✅ Acesso liberado!`);
    } else {
        showToast("⚠️ Credenciais incorretas.");
    }
});


document.getElementById('checkoutBtn').addEventListener('click', () => {
    if (cart.length === 0) return showToast("⚠️ Adicione produtos ao carrinho primeiro!");
    if (!loggedIn) {
        showToast("⚠️ Faça login para continuar.");
        document.getElementById('cartModal').style.display = 'none';
        document.getElementById('loginModal').style.display = 'flex';
        return;
    }
    document.getElementById('checkoutBtn').style.display = 'none';
    document.getElementById('pixArea').style.display = 'block';
});

document.getElementById('confirmPix').addEventListener('click', () => {
    cart = []; 
    updateCart(); 
    document.getElementById('cartModal').style.display = 'none';
    document.getElementById('pixArea').style.display = 'none';
    document.getElementById('checkoutBtn').style.display = 'block';
    showToast("✅ Pagamento aprovado! Pedido em preparação.");
});

document.getElementById('cartIcon').addEventListener('click', () => document.getElementById('cartModal').style.display = 'flex');
document.getElementById('closeCart').addEventListener('click', () => {
    document.getElementById('cartModal').style.display = 'none';
    document.getElementById('pixArea').style.display = 'none';
    document.getElementById('checkoutBtn').style.display = 'block';
});
document.getElementById('closeLogin').addEventListener('click', () => document.getElementById('loginModal').style.display = 'none');


renderProducts();
updateCart();
checkAuth();