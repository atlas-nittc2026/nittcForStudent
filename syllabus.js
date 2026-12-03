const form = document.querySelector(".syllabussearch");
const departmentSelect = document.getElementById("department");
const gradeSelect = document.getElementById("grade");
const resultArea = document.getElementById("syllabus");

form.addEventListener("submit", async(event) => {
    event.preventDefault();

    const department = departmentSelect.value;
    const grade = gradeSelect.value;

    if (!department && !grade) {
        resultArea.textContent = "学科または学年を選択してください。";
        return;
    }

    resultArea.textContent = "検索中...";

    try {
        const response = await fetch("./test.json");
        if (!response.ok) {
            throw new Error("ネットワークエラー");
        }
        const data = await response.json();
        const subjects = data.subjects.filter((subject) =>
            Array.isArray(subject.offerings) &&
            subject.offerings.some(
                (offering) =>
                    (!department || offering.department === department) &&
                    (!grade || offering.grade === grade)
            )
        );
        resultArea.replaceChildren();

        if (subjects.length === 0) {
            resultArea.textContent = "該当する科目はありません。";
            return;
        }

        resultArea.replaceChildren();

        const thead = document.createElement("thead");
        const headerRow = document.createElement("tr");
        const headerCell = document.createElement("th");

        headerCell.textContent = "科目名";
        headerRow.appendChild(headerCell);
        thead.appendChild(headerRow);

        const tbody = document.createElement("tbody");

        for (const subject of subjects) {
            const row = document.createElement("tr");
            const cell = document.createElement("td");

            cell.textContent = subject.name;
            row.appendChild(cell);
            tbody.appendChild(row);
        }

        resultArea.appendChild(thead);
        resultArea.appendChild(tbody);
    } catch (error) {
        console.log(error);
        resultArea.textContent = "教科データを読み込めませんでした．";
    }
});