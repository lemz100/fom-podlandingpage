import '../App.less';
import Button from './Button';

function Form({ onBtnClick, valid, error }) {
    return (
        <div className="form">
            <form noValidate onSubmit={onBtnClick} className={(valid === 'empty' || valid === 'invalid') ? 'error' : ''} >
                <input
                    type="text" 
                    name="email" 
                    id="email" 
                    placeholder='Email address' 
                    required
                />
                <Button />
            </form>
            <p className={`error-msg ${(valid === 'empty' || valid === 'invalid') ? 'visible' : ''}`}>
                {error}
            </p>
        </div>
    )
}

export default Form;