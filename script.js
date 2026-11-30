
const dateInput = document.getElementById("date");
const expenseForm = document.getElementById("expense-form");
const expenseList = document.getElementById("expense-list");
const categorySelect = document.getElementById("category");

// 합계 표시 요소
const totalIncomeElement = document.getElementById("total-income");
const totalExpenseElement = document.getElementById("total-expense");
const totalBalanceElement = document.getElementById("total-balance");

// 지출 카테고리
const expenseCategories = [
    "식비",
    "카페",
    "교통",
    "쇼핑",
    "생활",
    "문화",
    "의료",
    "주거",
    "통신",
    "기타"
];

// 수입 카테고리
const incomeCategories = [
    "급여",
    "용돈",
    "부수입",
    "금융소득",
    "환급",
    "기타"
];

// 카테고리 이모지
const categoryEmojis = {
    "식비": "🍚",
    "카페": "☕",
    "교통": "🚗",
    "쇼핑": "🛍️",
    "생활": "🏠",
    "문화": "🎬",
    "의료": "🏥",
    "주거": "🏡",
    "통신": "📱",
    "급여": "💰",
    "용돈": "🪙",
    "부수입": "💵",
    "금융소득": "📈",
    "환급": "↩️",
    "기타": "📦"
};

// 오늘 날짜 설정
const today = new Date();
const year = today.getFullYear();
const month = String(today.getMonth() + 1).padStart(2, "0");
const day = String(today.getDate()).padStart(2, "0");

dateInput.value = `${year}-${month}-${day}`;

// 입력 순서 기록
let entrySequence = 0;

// 카테고리 변경 함수
function updateCategories(type) {
    const categories = type === "income"
        ? incomeCategories
        : expenseCategories;

    categorySelect.innerHTML = "";

    const defaultOption = document.createElement("option");
    defaultOption.value = "";
    defaultOption.textContent = "카테고리를 선택하세요";
    defaultOption.disabled = true;
    defaultOption.selected = true;

    categorySelect.appendChild(defaultOption);

    categories.forEach(function (category) {
        const option = document.createElement("option");

        option.value = category;
        option.textContent = category;

        categorySelect.appendChild(option);
    });
}

// 구분 버튼 변경 시 카테고리 변경
const typeInputs = document.querySelectorAll('input[name="type"]');

typeInputs.forEach(function (input) {
    input.addEventListener("change", function () {
        updateCategories(this.value);
    });
});

// 날짜순 정렬 함수
function sortExpenses() {
    const items = Array.from(
        expenseList.querySelectorAll(".expense-item")
    );

    items.sort(function (a, b) {
        // 최근 날짜 우선
        const dateComparison = b.dataset.date.localeCompare(
            a.dataset.date
        );

        // 같은 날짜라면 최근 입력한 항목 우선
        if (dateComparison === 0) {
            return Number(b.dataset.time) - Number(a.dataset.time);
        }

        return dateComparison;
    });

    items.forEach(function (item) {
        expenseList.appendChild(item);
    });
}

// 합계 계산 함수
function updateSummary() {
    const items = expenseList.querySelectorAll(".expense-item");

    let totalIncome = 0;
    let totalExpense = 0;

    items.forEach(function (item) {
        const amount = Number(item.dataset.amount);
        const type = item.dataset.type;

        if (type === "income") {
            totalIncome += amount;
        } else {
            totalExpense += amount;
        }
    });

    const totalBalance = totalIncome - totalExpense;

    totalIncomeElement.textContent =
        `${totalIncome.toLocaleString("ko-KR")}원`;

    totalExpenseElement.textContent =
        `${totalExpense.toLocaleString("ko-KR")}원`;

    totalBalanceElement.textContent =
        `${totalBalance.toLocaleString("ko-KR")}원`;
// 내역 건수 계산
const totalCount = expenses.length;
const incomeCount = expenses.filter(item => item.dataset.type === "income").length;
const expenseCount = expenses.filter(item => item.dataset.type === "expense").length;

// 내역 건수 표시
document.getElementById("entry-count").textContent =
    `내역 총 ${totalCount}건 - 수입 ${incomeCount}건 - 지출 ${expenseCount}건`;

// 전체 삭제 버튼 활성화 / 비활성화
document.getElementById("delete-all-btn").disabled = totalCount === 0;
    // 지출이 수입보다 많으면 경고창 표시
    if (totalExpense > totalIncome) {
        alert("지출이 수입보다 많아요");
    }
}

// 내역이 없을 때 메시지 표시
function showEmptyMessage() {
    if (expenseList.querySelector(".expense-item")) {
        return;
    }

    const emptyMessage = document.createElement("div");
    emptyMessage.className = "empty-message";
    emptyMessage.textContent = "아직 내용이 없습니다";

    expenseList.appendChild(emptyMessage);
}

// 항목 삭제 함수
function deleteExpense(item) {
    item.remove();

    // 합계 다시 계산
    updateSummary();

    // 내역이 없으면 메시지 표시
    showEmptyMessage();
}

// 추가 버튼 클릭
expenseForm.addEventListener("submit", function (event) {
    event.preventDefault();

    // 입력값 가져오기
    const date = document.getElementById("date").value;

    const type = document.querySelector(
        'input[name="type"]:checked'
    ).value;

    const category = document.getElementById("category").value;
    const amount = Number(document.getElementById("amount").value);
    const memo = document.getElementById("memo").value;

    // 빈 목록 메시지 제거
    const emptyMessage = expenseList.querySelector(".empty-message");

    if (emptyMessage) {
        emptyMessage.remove();
    }

    // 내역 항목 생성
    const item = document.createElement("div");
    item.className = "expense-item";

    // 정렬 및 합계 계산을 위한 데이터 저장
    item.dataset.date = date;
    item.dataset.time = entrySequence++;
    item.dataset.amount = amount;
    item.dataset.type = type;

    // 왼쪽 정보
    const info = document.createElement("div");
    info.className = "expense-info";

    // 내용
    const memoElement = document.createElement("div");
    memoElement.className = "expense-memo";
    memoElement.textContent = memo || category;

    // 날짜 및 카테고리
    const details = document.createElement("div");
    details.className = "expense-details";

    const formattedDate = date.replace(/-/g, ".");
    const emoji = categoryEmojis[category] || "📦";

    details.textContent = `${formattedDate} · ${emoji} ${category}`;

    info.appendChild(memoElement);
    info.appendChild(details);

    // 오른쪽 영역
    const right = document.createElement("div");
    right.className = "expense-right";

    // 금액
    const amountElement = document.createElement("div");
    amountElement.className = `expense-amount ${type}`;

    const formattedAmount = amount.toLocaleString("ko-KR");

    if (type === "expense") {
        amountElement.textContent = `-${formattedAmount}원`;
    } else {
        amountElement.textContent = `+${formattedAmount}원`;
    }

    // 삭제 버튼
    const deleteButton = document.createElement("button");
    deleteButton.className = "delete-button";
    deleteButton.type = "button";
    deleteButton.textContent = "삭제";

    deleteButton.addEventListener("click", function () {
        deleteExpense(item);
    });

    right.appendChild(amountElement);
    right.appendChild(deleteButton);

    // 항목에 추가
    item.appendChild(info);
    item.appendChild(right);

    expenseList.appendChild(item);

    // 날짜순 정렬
    sortExpenses();

    // 합계 업데이트 및 경고 확인
    updateSummary();

    // 입력값 초기화
    expenseForm.reset();

    // 날짜는 오늘 날짜로 다시 설정
    dateInput.value = `${year}-${month}-${day}`;

    // 카테고리도 지출 기준으로 초기화
    updateCategories("expense");
});
// 전체 삭제
document.getElementById("delete-all-btn").addEventListener("click", function () {
    if (confirm("모든 내역을 삭제하시겠습니까?")) {
        document.getElementById("expense-list").innerHTML = "";

        updateSummary();

        // 빈 목록 메시지 표시
        const emptyMessage = document.getElementById("empty-message");
        if (emptyMessage) {
            emptyMessage.style.display = "block";
        }
    }
});