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
        document.getElementById('textbook').textContent = syllabusData.info.教科書教材;
        document.getElementById('instructor').textContent = syllabusData.info.担当教員;
        
        document.getElementById('goal').textContent = syllabusData.sections.到達目標;
    } catch (error) {
        console.error(error);
        subjectName.textContent = 'シラバスデータを読み込めませんでした';
    }
}

loadSyllabus();
