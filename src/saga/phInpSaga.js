import { call, put } from 'redux-saga/effects';
import { db } from "../components/firebase/init";
import { doc, setDoc } from "firebase/firestore";
import { addPhValRequested, addPhValSucceeded, addPhValError } from '../redux/phStatusReducer';

const addPHValue = async (db, year, prot, pHValue) => {
     try {
          await setDoc(doc(db, `${year}`, String(prot)), {
            pH: pHValue.toFixed(1)
          }, { merge: true });
          return true
      } catch (e) {
          console.error("Error adding document: ", e);
          return false
      }
}

export function* addPHValueSaga(action) {
    const prot = action.payload[0];
    const choosedYear = action.payload[1];
    const pHValue = action.payload[2];

    try {
        yield put(addPhValRequested());
        yield call(addPHValue, db, choosedYear, prot, Number(pHValue));
        yield put(addPhValSucceeded());
    } catch (error) {
        yield put(addPhValError());
    }
}