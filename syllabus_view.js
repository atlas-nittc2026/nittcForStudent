const subjectName = document.getElementById('subjectName');

async function loadSyllabus() {
    try {
        const response = await fetch('./2026_id_0025.json');
        if (!response.ok) {
            throw new Error('シラバスデータを読み込めませんでした');
        }

        const syllabusData = await response.json();
        subjectName.textContent = syllabusData.info.授業科目;
        document.getElementById('academicYear').textContent = syllabusData.info.開講年度;
        document.getElementById('subjectCategory').textContent = syllabusData.info.科目区分;
        document.getElementById('subjectForm').textContent = syllabusData.info.授業形態;
        document.getElementById('credit').textContent = syllabusData.info.単位の種別と単位数;
        document.getElementById('department').textContent = syllabusData.info.開設学科;
        document.getElementById('grade').textContent = syllabusData.info.対象学年;
        document.getElementById('semester').textContent = syllabusData.info.開設期;
        document.getElementById('instructorHours').textContent = syllabusData.info.週時間数;
        const textbook = document.getElementById('textbook');
            const textbooks = syllabusData.info.教科書教材;
            textbook.textContent = Array.isArray(textbooks)
                ? textbooks.join('\n')
                : textbooks;
            textbook.style.whiteSpace = 'pre-line';
        document.getElementById('instructor').textContent = syllabusData.info.担当教員;
    
        const goal = document.getElementById('goal');
            const goals = syllabusData.sections.到達目標;
            goal.textContent = Array.isArray(goals)
                ? goals.join('\n')
                : goals;
            goal.style.whiteSpace = 'pre-line';
        
    } catch (error) {
        console.error(error);
        subjectName.textContent = 'シラバスデータを読み込めませんでした';
    }
}

async function loadRubric() {
    try {
        const response = await fetch('./2026_id_0025.json');
        if (!response.ok) {
            throw new Error('ルーブリックデータを読み込めませんでした');
        }
        const syllabusData = await response.json();
        const rubric = document.getElementById('rubric');
        for( let i = 0 ; i < 5 ; i++ ){
            const row = document.createElement('tr');
            rubric.appendChild(row);
            for( let j = 0 ; j < 5 ; j++ ){
                if( i === 0 || j === 0 ){
                    const headerCell = document.createElement('th');
                    headerCell.textContent = syllabusData.tables[1][i][j];
                    headerCell.style.whiteSpace = 'nowrap';
                    row.appendChild(headerCell);
                }else{
                    const cell = document.createElement('td');
                    cell.textContent = syllabusData.tables[1][i][j];
                    row.appendChild(cell);
                }
            }
        }
    } catch (error) {
        console.error(error);
        document.getElementById('rubric').textContent = 'シラバスデータを読み込めませんでした';
    }
}

loadSyllabus();
loadRubric();
