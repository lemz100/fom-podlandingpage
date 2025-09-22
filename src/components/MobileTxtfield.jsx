import '../App.less';

function MobileTxtfield({ valid }) {
    return (
        <>
            <input 
                type="text"
                className={(valid === 'empty' || valid === 'invalid') ? 'error' : ''} 
                name="email" 
                id="email-mobile" 
                placeholder='Email address' 
                required
            />
        </>
    )
}

export default MobileTxtfield;