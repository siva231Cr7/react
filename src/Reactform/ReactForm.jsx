import react from "react";
import { zodResolver } from '@hookform/resolvers/zod';
import {z} from "zod";
import { useForm } from "react-hook-form"

const ReactFrom = ()=>{
 
    const schema = z.object({
          name: z.string().min(1, { message: 'Required' }),
          email: z.email(),
        });
  
      const {
          register,
          handleSubmit,
          formState: { errors },
        } = useForm({
          resolver: zodResolver(schema),
        });

const onSubmit = (data)=>{
    console.log(data)
}

    return (
        <div className="flex flex-col gap-5 shadow-lg border p-7 ">
         <form onSubmit={handleSubmit(onSubmit)} >
          <h1 className="text-3xl font-bold text-center">React form </h1>
          <div className=" flex flex-col gap-5">
            <label htmlFor="name">Name:</label>
            <input type="text" name="name"
            id="name"
            placeholder="enter your name..." 
            className="px-2 py-2 border outline-none" 
            {...register('name')}
            />
         {errors.name?.message && <p>{errors.name?.message}</p>}
          </div>
          <div className=" flex flex-col gap-5">
            <label htmlFor="email">Email:</label>
            <input type="text" name="email"
            id="email"
            placeholder="enter your email..." 
            className="px-2 py-2 border outline-none" 
            {...register('email')}
            />
        {errors.email?.message && <p>{errors.email?.message}</p>}
          </div>

          <div className=" flex flex-col gap-5">
            <button className="px-2 py-2 border rounded-lg bg-green-500 text-white">post </button>
          </div>
        </form>   
        </div>
    )
};

export default ReactFrom;