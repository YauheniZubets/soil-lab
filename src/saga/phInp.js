import { call, put } from 'redux-saga/effects';
import { db } from "../components/firebase/init";
import { doc, setDoc } from "firebase/firestore";
import { addPHRequested, addPHSucceeded, addPHError } from '../redux/loadStatusReducer';

const addPHValue = async (db, year, prot, pHValue) => {
     try {
          await setDoc(doc(db, `${year}`, String(prot)), {
              pH: pHValue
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

    try {
        yield put(addPHRequested());
        yield call(addPHValue, db, choosedYear, prot, pHValue);
        yield put(addPHSucceeded());
    } catch (error) {
        yield put(addPHError());
    }
}