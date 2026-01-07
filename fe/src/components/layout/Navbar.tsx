import { Button } from "../ui/button"
export default function Navbar(){
    return <nav className='flex justify-between p-2 border-b'>
        <h1 className='text-4xl font-semibold text-pink-600'>chat.Me</h1>
        <div className='flex gap-2'>
          <input type="text" name="" id="" placeholder='Enter room-id' className='border border-pink-700 px-4 py-2 rounded-full' />
          <Button className='bg-pink-600 hover:bg-pink-700 cursor-pointer'>Join Chat</Button>
        </div>
      </nav>
}