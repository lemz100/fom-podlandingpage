import './App.less';
import spotifyIcon from './assets/desktop/spotify.svg';
import applePodIcon from './assets/desktop/apple-podcast.svg';
import googlePodIcon from './assets/desktop/google-podcasts.svg';
import pocketCastIcon from './assets/desktop/pocket-casts.svg';
import { useState } from 'react';
import Logo from './components/Logo';
import Form from './components/Form';
import MobileForm from './components/MobileForm';

function App() {
  const [valid, setValid] = useState('');
  const [errorMsg, setError] = useState('');

  function validateInput(i) {
    const validateEmail = (value) => {
      const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return regex.test(value);
    };

    if(i === '') {
      return 'empty';
    } else if (!validateEmail(i)){
      return 'invalid';
    } else {
      return 'valid';
  }
}

  function handleSubmit(e) {
    e.preventDefault();
    let input = e.target.email.value;
    if(validateInput(input) === 'empty') {
      setValid('empty');
      setError('Oops! Please add your email');
    } else if(validateInput(input) === 'invalid') {
      setValid('invalid');
      setError('Oops! Please check your email');
    } else if(validateInput(input) === 'valid') {
      setValid('valid');
    }
  }

  return (
    <>
      <main>
        <Logo />
        <section className="content">
          <Logo />
          <section className="main-content">
            <span className="text">
              <p className="pod-header"><span>Publish your podcasts</span> everywhere.</p>
              <p className="pod-desc">
                Upload your audio to Pod with a single click. We’ll then distribute your podcast to Spotify,
                Apple Podcasts, Google Podcasts, Pocket Casts and more!
              </p>
            </span>
            <span className="logos">
              <img className='spotify' src={spotifyIcon} alt="spotify icon" />
              <img className='apple' src={applePodIcon} alt="apple podcast icon" />
              <img className='google' src={googlePodIcon} alt="google podcast icon" />
              <img className='pocketcasts' src={pocketCastIcon} alt="pocket cast icon" />
            </span>
            <MobileForm onBtnClick={handleSubmit} valid={valid} error={errorMsg}/>
            <Form onBtnClick={handleSubmit} valid={valid} error={errorMsg} />
          </section>
        </section>
      </main>
    </>
  );
}

export default App;
