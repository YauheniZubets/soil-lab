import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { db } from "../firebase/init";
import { doc, getDocs, query, collection } from "firebase/firestore";
import * as ExcelJS from 'exceljs';

export const PhRegJourn = (props) => {

    const {choosedYear} = props;

    const [allDataJ, setAllDataJ] = useState([]); 

    const downloadEstimateData = async (year) => { //загрузка с бд
        let allArr = [];
        const q = query(collection(db, year)); //выбор ведомости по месяцу
        const querySnapshot = await getDocs(q);
        querySnapshot.forEach((doc) => {
            const data = doc.data();
            const waterData = data?.waterData;
            if (waterData.length > 0) {
                waterData.forEach(wData => {
                    const date = new Date(data?.date.seconds * 1000);
                    const arrData = [date, `${data?.protocol}п/${date.getFullYear()}`, data?.code, `${wData.watData[1]}/${wData.watData[2]}`, `${wData.watData[3]}-${wData.watData[4]}`, `${wData.watData[7] || '0.5'}`,  'Определение pH', 'Зубец Е.А.'];
                    allArr.push(arrData);
                })
            }
        });
        allArr.sort((a, b) => (+a[0]) - (+b[0]));
        allArr.forEach((item, index) => item.unshift(index += 1));
        setAllDataJ([...allArr]);
    };

    useEffect(()=> {
        if (allDataJ.length > 0) saveExcPhJ(); // проверка на длину массива количесвтва и потом скачивание
    }, [allDataJ]);
    
    const cbClick = () => {
        downloadEstimateData(choosedYear);
    };
    
    const saveExcPhJ = () => {
        const workbook = new ExcelJS.Workbook();
        const worksheet = workbook.addWorksheet('Журнал учета образцов воды', {
            pageSetup:{paperSize: 9, orientation:'landscape'},
            views: [{style: 'pageLayout'}]
        });
        worksheet.pageSetup.margins = {
            left: 0.9, right: 0.1,
            top: 0.75, bottom: 0.75,
            header: 0.3, footer: 0.3
        };
        worksheet.pageSetup.printTitlesRow = '1:1';
        worksheet.headerFooter.oddFooter = "&RСтраница &P";
        worksheet.columns = [ 
            {width: 5, style: { font: { name: 'Times New Roman', size: 12} }},
            {width: 15, style: {font: { name: 'Times New Roman', size: 12} }},
            {width: 14, style: { font: { name: 'Times New Roman', size: 12} }},
            {width: 15, style: { font: { name: 'Times New Roman', size: 12} }},
            {width: 15, style: { font: { name: 'Times New Roman', size: 12} }},
            {width: 10, style: { font: { name: 'Times New Roman', size: 12} }},
            {width: 10, style: { font: { name: 'Times New Roman', size: 12} }},
            {width: 17, style: { font: { name: 'Times New Roman', size: 12} }},
            {width: 13, style: { font: { name: 'Times New Roman', size: 12} }}
        ];
       
        const row1 = worksheet.addRow(); // название
        row1.eachCell({ includeEmpty: true }, (cell) => {
            cell.alignment = { wrapText: true, vertical: 'top' };
        });
        row1.getCell(1).value = '№';
        row1.font = {
            name: 'Times New Roman',
            color: { argb: 'black' },
            size: 12,
            bold: true
        };
        
        row1.alignment ={ horizontal: 'center', vertical: 'middle',  wrapText: true };
        row1.getCell(2).value = 'Дата поступления, сдачи';
        row1.getCell(3).value = '№ протокола';
        row1.getCell(4).value = 'Шифр объекта';
        row1.getCell(5).value = 'Скважина / образец';
        row1.getCell(6).value = 'Глубина, м';
        row1.getCell(7).value = 'Объем пробы, л';
        row1.getCell(8).value = 'Вид испытания';
        row1.getCell(9).value = 'Выполнил';
        row1.getCell(10).value = 'Результаты принял';
        
        worksheet.addRows(allDataJ);

        // для скачивания
        workbook.xlsx.writeBuffer().then(data => {
        const blob = new Blob([data], {
          type: "application/vnd.openxmlformats-officedocument.spreadsheet.sheet",
        });
          const url = window.URL.createObjectURL(blob);
          const anchor = document.createElement('a');
          anchor.href = url;
          anchor.download = 'Журнал_учета_образцов_воды.xlsx';
          anchor.click();
          window.URL.revokeObjectURL(url);
        });
      
    }

    return (
        <div>
            <button onClick={cbClick}>Журнал регистрации образцов воды</button>
        </div>
    )
}