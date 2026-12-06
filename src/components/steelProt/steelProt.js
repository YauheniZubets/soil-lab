import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { db } from "../firebase/init";
import { doc, getDocs, query, collection } from "firebase/firestore";
import * as ExcelJS from 'exceljs';

export const SteelProt = (props) => {

    const {protName, protYear} = props;
    
    // !!!!на паузе!!!! нужно загружать на сервер скважины стали и глубины 

    const [allDataJ, setAllDataJ] = useState([]); 

    const downloadEstimateData = async (year) => { //загрузка с бд
        let allArr = [];
        const q = query(collection(db, String(year))); //выбор ведомости по месяцу
        const querySnapshot = await getDocs(q);
        querySnapshot.forEach((doc) => {
            const data = doc.data();
            const protocol = data?.protocol;
            const code = data?.code;
            const date = data?.date;
        });
    };

    useEffect(()=> {
        if (allDataJ.length > 0) saveExcPhJ(); // проверка на длину массива количесвтва и потом скачивание
    }, [allDataJ]);
    
    const cbClick = () => {
        downloadEstimateData(protYear);
    };
    
    const saveExcPhJ = () => {
        const workbook = new ExcelJS.Workbook();
        const worksheet = workbook.addWorksheet('Смета', {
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
        
        
        // worksheet.addRows(allDataJ);

        // для скачивания
        workbook.xlsx.writeBuffer().then(data => {
        const blob = new Blob([data], {
          type: "application/vnd.openxmlformats-officedocument.spreadsheet.sheet",
        });
          const url = window.URL.createObjectURL(blob);
          const anchor = document.createElement('a');
          anchor.href = url;
          anchor.download = 'Кст.xlsx';
          anchor.click();
          window.URL.revokeObjectURL(url);
        });
      
    }

    return (
        <div>
            <button onClick={cbClick}>Паспорт сталь</button>
        </div>
    )
}