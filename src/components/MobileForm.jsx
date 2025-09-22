import '../App.less';
import MobileButton from './MobileButton';
import MobileTxtfield from './MobileTxtfield';

function MobileForm({ onBtnClick, valid, error }) {
    return (
        <div className="form-mobile">
            <form 
                noValidate 
                onSubmit={onBtnClick}
            >
                <MobileTxtfield valid={valid}/>
                <MobileButton />
            </form>
            <p 
                className={`error-msg ${(valid === 'empty' || valid === 'invalid') ? 'visible' : ''}`}
            >
                {error}
            </p>
        </div>
    )
}

export default MobileForm;