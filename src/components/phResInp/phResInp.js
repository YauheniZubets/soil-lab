import { useState, useRef, useEffect } from 'react';
import { addPhValRequested } from '../../saga/actions';
import { useDispatch } from 'react-redux';
// import { Preloader } from '../preloader/preloader';
import './phResInp.css';

export const PhResInp = (props) => {

    const {prot, choosedYear, val} = props;

    const dispatch = useDispatch();
    // const loadStatus = useSelector(state => state.phStatus);

    const [value, setValue] = useState(val || '');
    const [isDisabled, setIsDisabled] = useState(val ? true : false);
    const timerRef = useRef(null);

    const TIMEOUT_MS = 3000;

    const resetTimer = (pHValue) => {
       
        const phRegexStrict = /^(?:1[0-3]|[0-9])\.[0-9]$|^14\.0$/;
        clearTimeout(timerRef.current);
        if (!isDisabled && value !== '' && phRegexStrict.test(pHValue)) {
            timerRef.current = setTimeout(() => {
                dispatch(addPhValRequested([prot, choosedYear, pHValue]));
                setIsDisabled(true);
            }, TIMEOUT_MS);
        }
    };

    useEffect(() => {
        return () => clearTimeout(timerRef.current);
    }, []);


    return (
        <div>
            {/* {loadStatus.isLoading && <Preloader />} */}
            <input type="text" className='water-inp' 
                placeholder="Значение pH" 
                value={value} 
                disabled={isDisabled}
                onChange={(e) => {
                    const pHValue = e.target.value;
                    setValue(pHValue);
                    resetTimer(pHValue);
                }}
                onFocus={resetTimer}
                onClick={resetTimer}
                onKeyDown={resetTimer}
            />
        </div>
    )
}