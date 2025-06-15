
import './App.css'

function App() {

  const handleSendEmail = (e) => {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);
    const emailInfo = Object.fromEntries(formData.entries());

    const mailToLink = `mailto:borhanuddin1503@gmail.com?subject=${emailInfo.subject}&body=${emailInfo.body}`;
    window.location.href = mailToLink;
  }

  return (
    <>
      <form className='max-w-50 mx-auto text-center' onSubmit={handleSendEmail}>
        <input type="text" name='subject' placeholder='subject' className='border w-full p-5 rounded-2xl'/><br /><br />
        <textarea name="body" id="" cols={20} rows={10} className='border w-full p-5 rounded-2xl' placeholder='Type your message:'></textarea>
        <input type="submit" value="Send Email" className='btn'/>
      </form>
    </>
  )
}

export default App
