// 评分项目数据
const ratingCriteria = [
    {
        id: 1,
        name: "情绪上的安全感",
        description: "和他在一起不用小心翼翼，他不会逃避、指责或否定我的感受",
        maxScore: 10
    },
    {
        id: 2,
        name: "真诚与坦白",
        description: "不玩心机，不故作冷漠，说话有分寸又真心",
        maxScore: 6
    },
    {
        id: 3,
        name: "情绪稳定",
        description: "不情绪化发泄，不把坏情绪甩给我，会理性沟通",
        maxScore: 6
    },
    {
        id: 4,
        name: "尊重与边界感",
        description: "尊重我的选择、节奏和隐私，不控制、不越界",
        maxScore: 5
    },
    {
        id: 5,
        name: "被理解的感觉",
        description: "能懂我没说完的话，也能接住我的情绪",
        maxScore: 7
    },
    {
        id: 6,
        name: "温柔和体贴",
        description: "温柔不是装出来，而是发自内心的在意",
        maxScore: 5
    },
    {
        id: 7,
        name: "价值观契合",
        description: "对人生、爱情、家庭、底线等方向一致",
        maxScore: 6
    },
    {
        id: 8,
        name: "上进但不内耗",
        description: "有目标、有热情，但不把压力丢给我",
        maxScore: 5
    },
    {
        id: 9,
        name: "有责任感",
        description: "说到做到，对关系和承诺负责",
        maxScore: 5
    },
    {
        id: 10,
        name: "有独立人格",
        description: "不依赖、不黏人，有自己的生活与节奏",
        maxScore: 4
    },
    {
        id: 11,
        name: "聊得来",
        description: "聊天自然、不尴尬，交流是舒服的",
        maxScore: 5
    },
    {
        id: 12,
        name: "生活方式相容",
        description: "作息、未来规划一致，不冲突",
        maxScore: 4
    },
    {
        id: 13,
        name: "陪伴的稳定性",
        description: "不是情绪来了才出现，而是长期陪伴",
        maxScore: 5
    },
    {
        id: 14,
        name: "眼神与温度感",
        description: "看向我的眼神是温柔、专注、有爱意的",
        maxScore: 3
    },
    {
        id: 15,
        name: "有魅力的思考方式",
        description: "观点吸引我，甚至影响我思考问题的方式",
        maxScore: 4
    },
    {
        id: 16,
        name: "能接纳真实的我",
        description: "接受我的脆弱、幼稚与敏感，不批判",
        maxScore: 4
    },
    {
        id: 17,
        name: "幽默或治愈感",
        description: "能让我笑、让我轻松，让世界不那么紧绷",
        maxScore: 3
    },
    {
        id: 18,
        name: "生活细节里的用心",
        description: "会记得我爱吃什么、在意什么，用细节表达在乎",
        maxScore: 3
    },
    {
        id: 19,
        name: "外貌/气质吸引",
        description: "干净、自然、顺眼，有自己的风格即可",
        maxScore: 3
    },
    {
        id: 20,
        name: "让我变得更好",
        description: "不是逼我改变，而是让我想变得更好",
        maxScore: 6
    }
];

// 当前评分数据
let currentScores = {};

// 初始化应用
function initApp() {
    renderRatingItems();
    updateTotalScore();
    loadHistory();
    
    // 计算并显示最高分
    const maxScore = ratingCriteria.reduce((sum, item) => sum + item.maxScore, 0);
    document.getElementById('maxScore').textContent = maxScore;
}

// 渲染评分项目
function renderRatingItems() {
    const container = document.getElementById('ratingItems');
    container.innerHTML = '';
    
    ratingCriteria.forEach((item, index) => {
        const itemDiv = document.createElement('div');
        itemDiv.className = 'rating-item';
        itemDiv.id = `item-${item.id}`;
        
        const currentScore = currentScores[item.id] || 0;
        if (currentScore > 0) {
            itemDiv.classList.add('scored');
        }
        
        itemDiv.innerHTML = `
            <div class="rating-header">
                <div class="rating-title">
                    <div class="rating-number">项目 ${item.id}</div>
                    <div class="rating-name">${item.name}</div>
                </div>
                <div class="rating-max">满分 ${item.maxScore}</div>
            </div>
            <div class="rating-description">${item.description}</div>
            <div class="rating-controls">
                <div class="score-input-wrapper">
                    <input 
                        type="range" 
                        class="score-input" 
                        id="score-${item.id}"
                        min="0" 
                        max="${item.maxScore}" 
                        value="${currentScore}"
                        step="0.5"
                        oninput="updateScore(${item.id}, this.value)"
                    >
                    <div class="score-display" id="display-${item.id}">${currentScore}</div>
                </div>
            </div>
        `;
        
        container.appendChild(itemDiv);
    });
}

// 更新单项评分
function updateScore(itemId, value) {
    currentScores[itemId] = parseFloat(value);
    document.getElementById(`display-${itemId}`).textContent = value;
    
    // 更新项目样式
    const itemDiv = document.getElementById(`item-${itemId}`);
    if (parseFloat(value) > 0) {
        itemDiv.classList.add('scored');
    } else {
        itemDiv.classList.remove('scored');
    }
    
    updateTotalScore();
}

// 更新总分
function updateTotalScore() {
    const total = Object.values(currentScores).reduce((sum, score) => sum + score, 0);
    const maxScore = ratingCriteria.reduce((sum, item) => sum + item.maxScore, 0);
    const percentage = (total / maxScore * 100).toFixed(1);
    
    document.getElementById('currentScore').textContent = total.toFixed(1);
    document.getElementById('percentageFill').style.width = percentage + '%';
    document.getElementById('percentageText').textContent = percentage + '%';
    
    updateResult(total, maxScore);
}

// 更新评估结果
function updateResult(total, maxScore) {
    const percentage = (total / maxScore * 100);
    const resultSection = document.getElementById('resultSection');
    const resultLevel = document.getElementById('resultLevel');
    const resultMessage = document.getElementById('resultMessage');
    
    if (total === 0) {
        resultSection.classList.remove('show');
        return;
    }
    
    resultSection.classList.add('show');
    
    let level, message, color;
    
    if (percentage >= 90) {
        level = '💖 理想型';
        message = '这是一个非常难得的人！从各方面来看，TA都具备了成为理想伴侣的特质。但记得，感情需要双方共同经营，保持真诚和尊重才能走得更远。';
        color = '#6c63ff';
    } else if (percentage >= 80) {
        level = '💝 优秀伴侣';
        message = 'TA在大多数重要的方面都表现出色。虽然可能有一些小的不足，但这些可以通过沟通和理解来改善。值得深入了解！';
        color = '#ff6b9d';
    } else if (percentage >= 70) {
        level = '💗 潜力股';
        message = 'TA有不少优点，但也有一些需要注意的地方。如果你们都愿意为彼此努力，这段关系是有发展潜力的。建议更多交流和观察。';
        color = '#ffa07a';
    } else if (percentage >= 60) {
        level = '💛 需要考虑';
        message = 'TA的评分处于中等水平。可能在一些重要的方面存在不足。建议你好好思考这些不足是否是你能接受的，或者是否可以通过沟通改善。';
        color = '#ffa502';
    } else if (percentage >= 50) {
        level = '🤔 慎重考虑';
        message = '目前的评分显示存在较多需要关注的问题。建议不要急于确定关系，给自己更多时间观察和思考，确认TA是否真的适合你。';
        color = '#ff7f50';
    } else {
        level = '⚠️ 建议暂停';
        message = '评分较低，说明在很多重要方面可能存在问题。爱情很美好，但不应该委屈自己。建议认真考虑这段关系是否值得继续。';
        color = '#ff4757';
    }
    
    resultLevel.textContent = level;
    resultLevel.style.color = color;
    resultMessage.textContent = message;
}

// 重置所有评分
function resetAll() {
    if (Object.keys(currentScores).length === 0) {
        return;
    }
    
    if (confirm('确定要重置所有评分吗？')) {
        currentScores = {};
        renderRatingItems();
        updateTotalScore();
    }
}

// 保存评分结果
function saveScore() {
    const total = Object.values(currentScores).reduce((sum, score) => sum + score, 0);
    
    if (total === 0) {
        alert('请先进行评分！');
        return;
    }
    
    const name = prompt('请为这次评分起个名字（例如：张三、第一印象等）：');
    if (!name) {
        return;
    }
    
    const history = JSON.parse(localStorage.getItem('ratingHistory') || '[]');
    const maxScore = ratingCriteria.reduce((sum, item) => sum + item.maxScore, 0);
    
    const record = {
        id: Date.now(),
        name: name,
        date: new Date().toLocaleString('zh-CN'),
        scores: { ...currentScores },
        total: total,
        maxScore: maxScore,
        percentage: (total / maxScore * 100).toFixed(1)
    };
    
    history.unshift(record);
    localStorage.setItem('ratingHistory', JSON.stringify(history));
    
    alert('保存成功！');
    loadHistory();
}

// 加载历史记录
function loadHistory() {
    const history = JSON.parse(localStorage.getItem('ratingHistory') || '[]');
    const historySection = document.getElementById('historySection');
    const historyList = document.getElementById('historyList');
    
    if (history.length === 0) {
        historySection.classList.remove('show');
        return;
    }
    
    historySection.classList.add('show');
    historyList.innerHTML = '';
    
    history.forEach(record => {
        const itemDiv = document.createElement('div');
        itemDiv.className = 'history-item';
        
        itemDiv.innerHTML = `
            <div class="history-info">
                <div class="history-name" style="font-weight: 600; font-size: 1.1em; margin-bottom: 5px; color: var(--text-dark);">${record.name}</div>
                <div class="history-date">${record.date}</div>
                <div class="history-score">${record.total.toFixed(1)} / ${record.maxScore} (${record.percentage}%)</div>
            </div>
            <div class="history-actions">
                <button class="btn btn-secondary btn-small" onclick="loadRecord(${record.id})">查看</button>
                <button class="btn btn-secondary btn-small" onclick="deleteRecord(${record.id})">删除</button>
            </div>
        `;
        
        historyList.appendChild(itemDiv);
    });
}

// 加载历史记录
function loadRecord(id) {
    const history = JSON.parse(localStorage.getItem('ratingHistory') || '[]');
    const record = history.find(r => r.id === id);
    
    if (!record) {
        alert('记录不存在！');
        return;
    }
    
    currentScores = { ...record.scores };
    renderRatingItems();
    updateTotalScore();
    
    // 滚动到顶部
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// 删除历史记录
function deleteRecord(id) {
    if (!confirm('确定要删除这条记录吗？')) {
        return;
    }
    
    let history = JSON.parse(localStorage.getItem('ratingHistory') || '[]');
    history = history.filter(r => r.id !== id);
    localStorage.setItem('ratingHistory', JSON.stringify(history));
    
    loadHistory();
}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', initApp);

