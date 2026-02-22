import React from 'react';
import './WordForm.css';

export default function WordForm() {
    return (
        <section className='card-form'>
          <h2>Add a new word</h2>
          <form action="#" method="GET">
            <div className='form-row'>
              <label>
                English:
                <input type="text" name="english" placeholder='English'/>
              </label>
            </div>
            <div className='form-row'>
              <label>
                Norwegian:
                <input type="text" name="norwegian" placeholder='Norwegian'/>
              </label>
            </div>
            <div className='form-row'>
              <button type='submit'>Add Word</button>
            </div>
          </form>
        </section>
    )
}