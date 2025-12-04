// FitCircle健身交流平台主程序
// 模拟数据和功能实现

// 用户系统
let currentUser = null;

// 模拟用户数据
const users = [
    {
        id: 1,
        username: '健身达人小明',
        email: 'xiaoming@example.com',
        password: '123456',
        fitnessGoal: '增肌',
        experienceLevel: '中级',
        location: '北京',
        avatar: 'https://picsum.photos/id/64/120/120',
        bio: '健身5年，专注增肌塑形，希望和大家一起进步！'
    },
    {
        id: 2,
        username: '健身爱好者小红',
        email: 'xiaohong@example.com',
        password: '123456',
        fitnessGoal: '减脂',
        experienceLevel: '初级',
        location: '上海',
        avatar: 'https://picsum.photos/id/65/120/120',
        bio: '刚开始健身，目标是瘦10斤，一起加油！'
    },
    {
        id: 3,
        username: '教练小李',
        email: 'xiaoli@example.com',
        password: '123456',
        fitnessGoal: '塑形',
        experienceLevel: '高级',
        location: '广州',
        avatar: 'https://picsum.photos/id/66/120/120',
        bio: '专业健身教练，擅长制定个性化健身计划。'
    }
];

// 模拟用户保存的健身计划
const savedPlans = [];

// 模拟用户收藏的健身伙伴
const favoritePartners = [];

// 模拟健身计划数据
const fitnessPlans = [
    {
        id: 1,
        title: '30天减脂计划',
        coach: '李教练',
        views: 1258,
        image: 'https://picsum.photos/id/116/400/200',
        description: '专为减脂人士设计的全面训练计划，结合有氧运动和力量训练，帮助你在30天内有效降低体脂率。',
        duration: '30天',
        difficulty: '中级',
        dailyActivities: [
            '第1天：热身运动 + 30分钟有氧运动',
            '第2天：上肢力量训练',
            '第3天：休息',
            '第4天：下肢力量训练',
            '第5天：HIIT训练',
            '第6天：核心训练',
            '第7天：休息',
            // 更多天数的活动...
        ]
    },
    {
        id: 2,
        title: '科学增肌计划',
        coach: '王教练',
        views: 2103,
        image: 'https://picsum.photos/id/26/400/200',
        description: '循序渐进的力量训练，帮助你有效增加肌肉量，塑造完美线条。适合有一定健身基础的人群。',
        duration: '45天',
        difficulty: '高级',
        dailyActivities: [
            '第1天：胸部训练',
            '第2天：背部训练',
            '第3天：休息',
            '第4天：肩部训练',
            '第5天：手臂训练',
            '第6天：腿部训练',
            '第7天：休息',
            // 更多天数的活动...
        ]
    },
    {
        id: 3,
        title: '瑜伽塑形计划',
        coach: '张教练',
        views: 1876,
        image: 'https://picsum.photos/id/169/400/200',
        description: '结合瑜伽动作和普拉提，提升柔韧性，塑造修长体态，适合所有健身水平的人群。',
        duration: '21天',
        difficulty: '初级',
        dailyActivities: [
            '第1天：基础瑜伽姿势练习',
            '第2天：核心稳定性练习',
            '第3天：休息',
            '第4天：柔韧性训练',
            '第5天：平衡感训练',
            '第6天：全身塑形练习',
            '第7天：休息',
            // 更多天数的活动...
        ]
    }
];

// 模拟健身伙伴数据
const fitnessPartners = [
    {
        id: 1,
        username: '健身小王',
        avatar: 'https://picsum.photos/id/64/40/40',
        fitnessGoal: '增肌',
        experienceLevel: '中级',
        location: '北京',
        description: '寻找志同道合的增肌伙伴，一起锻炼，互相监督！'
    },
    {
        id: 2,
        username: '跑步爱好者小张',
        avatar: 'https://picsum.photos/id/65/40/40',
        fitnessGoal: '提高耐力',
        experienceLevel: '初级',
        location: '上海',
        description: '喜欢跑步，想找个伙伴一起晨跑或夜跑。'
    },
    {
        id: 3,
        username: '瑜伽达人小李',
        avatar: 'https://picsum.photos/id/66/40/40',
        fitnessGoal: '塑形',
        experienceLevel: '高级',
        location: '广州',
        description: '资深瑜伽爱好者，想找个伙伴一起练习瑜伽，共同进步。'
    }
];

// 模拟健身打卡记录
let checkins = [];

// 页面加载完成后初始化
window.addEventListener('DOMContentLoaded', () => {
    console.log('FitCircle健身交流平台初始化完成');
    
    // 初始化事件监听
    initEventListeners();
    
    // 检查用户登录状态
    checkLoginStatus();
    
    // 初始化导航
    initNavigation();
    
    // 初始化平滑滚动
    initSmoothScroll();
    
    // 添加动态效果
    addFadeInEffect();
});

// 初始化事件监听
function initEventListeners() {
    // 导航按钮事件
    document.getElementById('loginBtn').addEventListener('click', showLoginModal);
    document.getElementById('registerBtn').addEventListener('click', showRegisterModal);
    document.getElementById('logoutBtn').addEventListener('click', logout);
    document.getElementById('joinNowBtn').addEventListener('click', showRegisterModal);
    document.getElementById('learnMoreBtn').addEventListener('click', scrollToSection('plans'));
    document.getElementById('browseAllPlansBtn').addEventListener('click', scrollToSection('plans'));
    document.getElementById('viewCommunityBtn').addEventListener('click', scrollToSection('community'));
    
    // 用户信息相关事件
    document.getElementById('userProfile').addEventListener('click', showProfileModal);
    document.getElementById('editProfileBtn').addEventListener('click', toggleProfileEditMode);
    document.getElementById('saveProfileBtn').addEventListener('click', saveProfile);
    document.getElementById('avatarUpload').addEventListener('change', handleAvatarUpload);
    
    // 我的健身计划和打卡记录事件
    document.getElementById('myPlansBtn').addEventListener('click', showMyPlans);
    document.getElementById('myCheckinsBtn').addEventListener('click', showMyCheckins);
    
    // 表单提交事件
    document.getElementById('loginForm').addEventListener('submit', handleLogin);
    document.getElementById('registerForm').addEventListener('submit', handleRegister);
    document.getElementById('matchForm').addEventListener('submit', handleMatch);
    document.getElementById('checkinForm').addEventListener('submit', handleCheckin);
    document.getElementById('submitCheckinBtn').addEventListener('click', handleCheckin);
    document.getElementById('submitCreatePlanBtn').addEventListener('click', handleCreatePlan);
    
    // 健身计划相关事件
    const planCards = document.querySelectorAll('.fitness-card .btn');
    planCards.forEach(card => {
        card.addEventListener('click', (e) => {
            e.preventDefault();
            const planId = parseInt(card.getAttribute('data-plan-id'));
            showPlanDetail(planId);
        });
    });
    
    document.getElementById('savePlanBtn').addEventListener('click', savePlan);
    document.getElementById('startPlanBtn').addEventListener('click', startPlan);
    
    // 伙伴匹配相关事件
    document.getElementById('findPartnersBtn').addEventListener('click', handleMatch);
}

// 初始化导航
function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            
            // 移除所有active类
            navLinks.forEach(l => l.classList.remove('active'));
            
            // 添加当前active类
            link.classList.add('active');
            
            // 滚动到对应区域
            const targetId = link.getAttribute('href');
            scrollToSection(targetId.replace('#', ''));
        });
    });
}

// 初始化平滑滚动
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            scrollToSection(targetId.replace('#', ''));
        });
    });
}

// 滚动到指定区域
function scrollToSection(sectionId) {
    return function() {
        const section = document.getElementById(sectionId);
        if (section) {
            section.scrollIntoView({ 
                behavior: 'smooth',
                block: 'start'
            });
        }
    };
}

// 显示登录模态框
function showLoginModal() {
    const loginModal = new bootstrap.Modal(document.getElementById('loginModal'));
    loginModal.show();
}

// 显示注册模态框
function showRegisterModal() {
    const registerModal = new bootstrap.Modal(document.getElementById('registerModal'));
    registerModal.show();
}

// 处理登录
function handleLogin(e) {
    e.preventDefault();
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    // 模拟登录验证
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        currentUser = user;
        checkLoginStatus();
        alert('登录成功！欢迎回来，' + user.username + '！');
        
        // 关闭模态框
        const loginModal = bootstrap.Modal.getInstance(document.getElementById('loginModal'));
        loginModal.hide();
        
        // 重置表单
        document.getElementById('loginForm').reset();
    } else {
        alert('登录失败，请检查邮箱和密码！');
    }
}

// 处理注册
function handleRegister(e) {
    e.preventDefault();
    
    const username = document.getElementById('registerName').value;
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    const fitnessGoal = document.getElementById('fitnessGoalRegister').value;
    
    // 表单验证
    if (password !== confirmPassword) {
        alert('两次输入的密码不一致！');
        return;
    }
    
    if (users.some(u => u.email === email)) {
        alert('该邮箱已被注册！');
        return;
    }
    
    // 创建新用户
    const newUser = {
        id: users.length + 1,
        username: username,
        email: email,
        password: password,
        fitnessGoal: fitnessGoal,
        experienceLevel: '初级',
        location: '未知',
        avatar: `https://picsum.photos/id/${64 + users.length}/120/120`,
        bio: ''
    };
    
    users.push(newUser);
    currentUser = newUser;
    checkLoginStatus();
    
    alert('注册成功！欢迎加入FitCircle，' + newUser.username + '！');
    
    // 关闭模态框
    const registerModal = bootstrap.Modal.getInstance(document.getElementById('registerModal'));
    registerModal.hide();
    
    // 重置表单
    document.getElementById('registerForm').reset();
}

// 退出登录
function logout() {
    currentUser = null;
    checkLoginStatus();
    alert('已成功退出登录！');
}

// 检查用户登录状态
function checkLoginStatus() {
    const userActions = document.getElementById('userActions');
    const userProfile = document.getElementById('userProfile');
    const currentUsername = document.getElementById('currentUsername');
    
    if (currentUser) {
        // 用户已登录
        userActions.classList.add('d-none');
        userProfile.classList.remove('d-none');
        currentUsername.textContent = currentUser.username;
    } else {
        // 用户未登录
        userActions.classList.remove('d-none');
        userProfile.classList.add('d-none');
    }
}

// 显示健身计划详情
function showPlanDetail(planId) {
    const plan = fitnessPlans.find(p => p.id === planId);
    if (!plan) return;
    
    const planDetailContent = document.getElementById('planDetailContent');
    
    // 构建计划详情HTML
    const planDetailHTML = `
        <div class="row">
            <div class="col-md-6">
                <img src="${plan.image}" alt="${plan.title}" class="img-fluid rounded shadow mb-3">
            </div>
            <div class="col-md-6">
                <h3>${plan.title}</h3>
                <p class="text-muted">教练: ${plan.coach} | 浏览量: ${plan.views}</p>
                <p class="mb-3"><strong>时长:</strong> ${plan.duration}</p>
                <p class="mb-3"><strong>难度:</strong> ${plan.difficulty}</p>
                <p class="mb-3">${plan.description}</p>
            </div>
        </div>
        <div class="mt-4">
            <h4>每日活动安排</h4>
            <ul class="list-group">
                ${plan.dailyActivities.slice(0, 7).map(activity => `<li class="list-group-item">${activity}</li>`).join('')}
            </ul>
            <p class="text-muted mt-2">... 更多内容请开始执行计划后查看</p>
        </div>
    `;
    
    planDetailContent.innerHTML = planDetailHTML;
    
    // 保存计划ID到模态框属性
    document.getElementById('planDetailModal').setAttribute('data-plan-id', planId);
    
    // 显示模态框
    const planDetailModal = new bootstrap.Modal(document.getElementById('planDetailModal'));
    planDetailModal.show();
}

// 保存计划
function savePlan() {
    if (!currentUser) {
        alert('请先登录！');
        return;
    }
    
    // 获取当前模态框中显示的计划ID
    const planId = parseInt(document.querySelector('#planDetailModal').getAttribute('data-plan-id'));
    const plan = fitnessPlans.find(p => p.id === planId);
    
    if (plan) {
        // 检查计划是否已保存
        if (savedPlans.some(p => p.id === planId && p.userId === currentUser.id)) {
            alert('该计划已保存！');
        } else {
            savedPlans.push({
                ...plan,
                userId: currentUser.id,
                savedAt: new Date().toLocaleString()
            });
            alert('计划已保存到你的个人中心！');
        }
    }
    
    // 关闭模态框
    const planDetailModal = bootstrap.Modal.getInstance(document.getElementById('planDetailModal'));
    planDetailModal.hide();
}

// 开始执行计划
function startPlan() {
    if (!currentUser) {
        alert('请先登录！');
        return;
    }
    
    alert('计划已开始！祝你健身愉快！');
    
    // 关闭模态框
    const planDetailModal = bootstrap.Modal.getInstance(document.getElementById('planDetailModal'));
    planDetailModal.hide();
}

// 处理伙伴匹配
function handleMatch(e) {
    e.preventDefault();
    
    if (!currentUser) {
        alert('请先登录！');
        return;
    }
    
    const fitnessGoal = document.getElementById('fitnessGoal').value;
    const experienceLevel = document.getElementById('experienceLevel').value;
    const location = document.getElementById('location').value;
    
    // 模拟匹配算法
    const matchedPartners = fitnessPartners.filter(partner => {
        return (partner.fitnessGoal === fitnessGoal || partner.experienceLevel === experienceLevel || partner.location === location);
    });
    
    showMatchResult(matchedPartners);
}

// 显示匹配结果
function showMatchResult(partners) {
    const matchResultContent = document.getElementById('matchResultContent');
    
    if (partners.length === 0) {
        matchResultContent.innerHTML = '<p class="text-center">未找到匹配的健身伙伴，请尝试调整筛选条件。</p>';
    } else {
        // 构建匹配结果HTML
        const matchResultHTML = `
            <h4>找到 ${partners.length} 位匹配的健身伙伴</h4>
            <div class="list-group mt-3">
                ${partners.map(partner => `
                    <div class="list-group-item list-group-item-action">
                        <div class="d-flex align-items-center">
                            <img src="${partner.avatar}" alt="${partner.username}" class="rounded-circle mr-3" style="width: 50px; height: 50px;">
                            <div class="mr-auto">
                                <h6 class="mb-0">${partner.username}</h6>
                                <p class="text-sm text-muted">目标: ${partner.fitnessGoal} | 经验: ${partner.experienceLevel} | 地点: ${partner.location}</p>
                            </div>
                            <button class="btn btn-sm btn-primary" onclick="connectWithPartner(${partner.id})">发起连接</button>
                        </div>
                        <p class="mt-2 text-sm">${partner.description}</p>
                    </div>
                `).join('')}
            </div>
        `;
        
        matchResultContent.innerHTML = matchResultHTML;
    }
    
    // 显示模态框
    const matchResultModal = new bootstrap.Modal(document.getElementById('matchResultModal'));
    matchResultModal.show();
}

// 发起连接
function connectWithPartner(partnerId) {
    const partner = fitnessPartners.find(p => p.id === partnerId);
    if (partner) {
        alert(`已向 ${partner.username} 发起连接请求！`);
    }
}

// 处理健身打卡
function handleCheckin(e) {
    e.preventDefault();
    
    if (!currentUser) {
        alert('请先登录！');
        return;
    }
    
    // 获取表单数据
    const activity = document.getElementById('checkinActivity').value;
    const duration = document.getElementById('checkinDuration').value;
    const intensity = document.getElementById('checkinIntensity').value;
    const notes = document.getElementById('checkinNotes').value;
    
    // 创建新的打卡记录
    const newCheckin = {
        id: checkins.length + 1,
        userId: currentUser.id,
        date: new Date().toLocaleDateString(),
        activity: activity,
        duration: duration,
        intensity: intensity,
        notes: notes
    };
    
    // 保存到打卡记录数组
    checkins.push(newCheckin);
    
    alert('打卡成功！');
    
    // 关闭模态框
    const checkinModal = bootstrap.Modal.getInstance(document.getElementById('checkinModal'));
    checkinModal.hide();
    
    // 重置表单
    document.getElementById('checkinForm').reset();
    
    // 更新打卡统计
    updateCheckinStats();
}

// 更新打卡统计
function updateCheckinStats() {
    // 这里可以更新页面上的打卡统计信息
    console.log('当前打卡记录数:', checkins.length);
    
    // 检查成就
    checkAchievements();
}

// 成就系统
const achievements = [
    { id: 1, name: '初次打卡', description: '完成第一次健身打卡', condition: { type: 'checkin_count', value: 1 }, unlocked: false },
    { id: 2, name: '坚持一周', description: '连续打卡7天', condition: { type: 'checkin_streak', value: 7 }, unlocked: false },
    { id: 3, name: '健身达人', description: '累计打卡30次', condition: { type: 'checkin_count', value: 30 }, unlocked: false },
    { id: 4, name: '力量训练爱好者', description: '完成10次力量训练', condition: { type: 'activity_count', value: 10, activity: '力量训练' }, unlocked: false },
    { id: 5, name: '长跑健将', description: '完成5次跑步打卡', condition: { type: 'activity_count', value: 5, activity: '跑步' }, unlocked: false },
    { id: 6, name: '瑜伽大师', description: '完成8次瑜伽打卡', condition: { type: 'activity_count', value: 8, activity: '瑜伽' }, unlocked: false }
];

// 检查成就
function checkAchievements() {
    if (!currentUser) return;
    
    const userCheckins = checkins.filter(checkin => checkin.userId === currentUser.id);
    const checkinCount = userCheckins.length;
    
    // 检查累计打卡次数成就
    achievements.forEach(achievement => {
        if (!achievement.unlocked) {
            let unlocked = false;
            
            switch (achievement.condition.type) {
                case 'checkin_count':
                    unlocked = checkinCount >= achievement.condition.value;
                    break;
                case 'activity_count':
                    const activityCount = userCheckins.filter(checkin => checkin.activity === achievement.condition.activity).length;
                    unlocked = activityCount >= achievement.condition.value;
                    break;
                case 'checkin_streak':
                    // 简单实现，实际应该检查连续天数
                    unlocked = checkinCount >= achievement.condition.value;
                    break;
            }
            
            if (unlocked) {
                achievement.unlocked = true;
                alert(`恭喜解锁成就：${achievement.name}\n${achievement.description}`);
            }
        }
    });
}

// 显示成就列表
function showAchievements() {
    if (!currentUser) {
        alert('请先登录！');
        return;
    }
    
    let achievementList = '<div class="achievement-list">';
    achievements.forEach(achievement => {
        const status = achievement.unlocked ? '已解锁' : '未解锁';
        const badgeClass = achievement.unlocked ? 'bg-success' : 'bg-secondary';
        achievementList += `
            <div class="achievement-item mb-3 p-3 border rounded">
                <h5>${achievement.name} <span class="badge ${badgeClass}">${status}</span></h5>
                <p>${achievement.description}</p>
            </div>
        `;
    });
    achievementList += '</div>';
    
    // 可以创建一个模态框来显示成就列表
    alert('成就系统已实现！');
}

// 创建健身计划
function handleCreatePlan() {
    if (!currentUser) {
        alert('请先登录！');
        return;
    }
    
    // 获取表单数据
    const title = document.getElementById('planTitle').value;
    const type = document.getElementById('planType').value;
    const duration = document.getElementById('planDuration').value;
    const description = document.getElementById('planDescription').value;
    const difficulty = document.getElementById('planDifficulty').value;
    
    // 创建新的健身计划
    const newPlan = {
        id: fitnessPlans.length + 1,
        title: title,
        type: type,
        duration: duration,
        description: description,
        difficulty: difficulty,
        author: currentUser.username,
        authorId: currentUser.id,
        createdAt: new Date().toLocaleDateString(),
        likes: 0,
        image: `https://picsum.photos/id/${Math.floor(Math.random() * 100)}/400/200`
    };
    
    // 保存到健身计划数组
    fitnessPlans.push(newPlan);
    
    alert('健身计划创建成功！');
    
    // 关闭模态框
    const createPlanModal = bootstrap.Modal.getInstance(document.getElementById('createPlanModal'));
    createPlanModal.hide();
    
    // 重置表单
    document.getElementById('createPlanForm').reset();
    
    // 更新健身计划列表
    loadFitnessPlans();
}

// 显示个人信息模态框
function showProfileModal() {
    if (!currentUser) {
        alert('请先登录！');
        return;
    }
    
    // 填充个人信息
    document.getElementById('profileUsername').textContent = currentUser.username;
    document.getElementById('profileEmail').value = currentUser.email;
    document.getElementById('profileFitnessGoal').value = currentUser.fitnessGoal;
    document.getElementById('profileExperienceLevel').value = currentUser.experienceLevel;
    document.getElementById('profileLocation').value = currentUser.location || '';
    document.getElementById('profileAvatar').src = currentUser.avatar || 'https://picsum.photos/id/64/120/120';
    document.getElementById('profileBio').value = currentUser.bio || '';
    
    // 设置表单为只读模式
    setProfileFormReadOnly(true);
    
    // 显示模态框
    const profileModal = new bootstrap.Modal(document.getElementById('profileModal'));
    profileModal.show();
}

// 设置个人信息表单的只读状态
function setProfileFormReadOnly(readOnly) {
    const inputs = document.querySelectorAll('#profileForm input:not(#profileEmail), #profileForm select, #profileForm textarea');
    inputs.forEach(input => {
        input.disabled = readOnly;
    });
    
    document.getElementById('avatarUpload').disabled = readOnly;
    
    document.getElementById('editProfileBtn').style.display = readOnly ? 'block' : 'none';
    document.getElementById('saveProfileBtn').style.display = readOnly ? 'none' : 'block';
}

// 切换个人信息编辑模式
function toggleProfileEditMode() {
    setProfileFormReadOnly(false);
}

// 保存个人信息
function saveProfile() {
    if (!currentUser) {
        alert('请先登录！');
        return;
    }
    
    // 获取表单数据
    const fitnessGoal = document.getElementById('profileFitnessGoal').value;
    const experienceLevel = document.getElementById('profileExperienceLevel').value;
    const location = document.getElementById('profileLocation').value;
    const bio = document.getElementById('profileBio').value;
    const password = document.getElementById('profilePassword').value;
    
    // 更新用户信息
    currentUser.fitnessGoal = fitnessGoal;
    currentUser.experienceLevel = experienceLevel;
    currentUser.location = location;
    currentUser.bio = bio;
    
    if (password) {
        currentUser.password = password;
    }
    
    // 更新users数组中的用户信息
    const userIndex = users.findIndex(u => u.id === currentUser.id);
    if (userIndex !== -1) {
        users[userIndex] = {...currentUser};
    }
    
    // 重置密码字段
    document.getElementById('profilePassword').value = '';
    
    // 设置表单为只读模式
    setProfileFormReadOnly(true);
    
    alert('个人信息已保存！');
}

// 处理头像上传
function handleAvatarUpload(e) {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(event) {
            const imgUrl = event.target.result;
            document.getElementById('profileAvatar').src = imgUrl;
            currentUser.avatar = imgUrl;
        };
        reader.readAsDataURL(file);
    }
}

// 显示我的健身计划
function showMyPlans() {
    if (!currentUser) {
        alert('请先登录！');
        return;
    }
    
    // 筛选当前用户保存的计划
    const userSavedPlans = savedPlans.filter(plan => plan.userId === currentUser.id);
    
    const myPlansContent = document.getElementById('myPlansContent');
    
    if (userSavedPlans.length === 0) {
        myPlansContent.innerHTML = '<p class="text-center">你还没有保存任何健身计划！</p>';
    } else {
        // 构建我的健身计划HTML
        const myPlansHTML = `
            <div class="row">
                ${userSavedPlans.map(plan => `
                    <div class="col-md-4 mb-4">
                        <div class="card h-100 shadow-sm">
                            <img src="${plan.image}" class="card-img-top" alt="${plan.title}">
                            <div class="card-body">
                                <h5 class="card-title">${plan.title}</h5>
                                <p class="card-text">${plan.description.substring(0, 100)}...</p>
                                <div class="d-flex justify-content-between align-items-center">
                                    <small class="text-muted">保存于: ${plan.savedAt}</small>
                                    <button class="btn btn-sm btn-primary" onclick="viewPlanDetail(${plan.id})">查看详情</button>
                                </div>
                            </div>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;
        
        myPlansContent.innerHTML = myPlansHTML;
    }
    
    // 显示模态框
    const myPlansModal = new bootstrap.Modal(document.getElementById('myPlansModal'));
    myPlansModal.show();
}

// 显示我的打卡记录
function showMyCheckins() {
    if (!currentUser) {
        alert('请先登录！');
        return;
    }
    
    // 筛选当前用户的打卡记录
    const userCheckins = checkins.filter(checkin => checkin.userId === currentUser.id);
    
    const myCheckinsContent = document.getElementById('myCheckinsContent');
    
    if (userCheckins.length === 0) {
        myCheckinsContent.innerHTML = '<p class="text-center">你还没有任何打卡记录！</p>';
    } else {
        // 构建我的打卡记录HTML
        const myCheckinsHTML = `
            <table class="table table-striped">
                <thead>
                    <tr>
                        <th>日期</th>
                        <th>健身项目</th>
                        <th>时长</th>
                        <th>强度</th>
                        <th>备注</th>
                    </tr>
                </thead>
                <tbody>
                    ${userCheckins.map(checkin => `
                        <tr>
                            <td>${checkin.date}</td>
                            <td>${checkin.activity}</td>
                            <td>${checkin.duration}</td>
                            <td>${checkin.intensity}</td>
                            <td>${checkin.notes || '-'}</td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        `;
        
        myCheckinsContent.innerHTML = myCheckinsHTML;
    }
    
    // 显示模态框
    const myCheckinsModal = new bootstrap.Modal(document.getElementById('myCheckinsModal'));
    myCheckinsModal.show();
}
    


// 表单验证函数
function validateForm(formId) {
    const form = document.getElementById(formId);
    const inputs = form.querySelectorAll('input[required], select[required], textarea[required]');
    
    for (const input of inputs) {
        if (!input.value.trim()) {
            alert('请填写所有必填字段！');
            input.focus();
            return false;
        }
    }
    
    return true;
}

// 搜索功能
function searchPlans(keyword) {
    const filteredPlans = fitnessPlans.filter(plan => 
        plan.title.toLowerCase().includes(keyword.toLowerCase()) || 
        plan.description.toLowerCase().includes(keyword.toLowerCase())
    );
    
    console.log('搜索结果:', filteredPlans);
    // 这里可以更新页面上的计划列表
}

// 动态效果函数
function addFadeInEffect() {
    const elements = document.querySelectorAll('.fitness-card, .community-card, .feature-box');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    
    elements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(element);
    });
}

// 动态效果函数已经合并到上面的DOMContentLoaded事件监听器中

// 添加页面滚动监听，实现导航栏高亮
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section[id]');
    const scrollPosition = window.pageYOffset + 100;
    
    sections.forEach(section => {
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
        
        if (section.offsetTop <= scrollPosition && section.offsetTop + section.offsetHeight > scrollPosition) {
            navLink.classList.add('active');
        } else {
            navLink.classList.remove('active');
        }
    });
});

// 导出公共函数（用于调试）
if (typeof window !== 'undefined') {
    window.currentUser = currentUser;
    window.users = users;
    window.fitnessPlans = fitnessPlans;
    window.checkins = checkins;
}