import ContactForm from "../../components/contact-form";

function Form() {
  return (
    <div className="wrapper form-section bg-home  bg-center w-full p-5 sm:px-10 md:px-20 md:py-20 h-full md:h-screen">
      <div className="grid grid-cols-1  md:grid md:grid-cols-2 gap-3 items-center">
        <div className="col-span-1">
          <p className="text-big font-fustat text-center md:text-left capitalize text-3xl  sm:text-5xl lg:text-7xl mb-5">
            have question or 
            want to know 
            more
          </p>
          <p className="text-md text-center md:text-left text-title">
            Feel free to reach out- we would love to <br /> hear from you!
          </p>
          <div className="pre-footer flex justify-center md:mx-0 mx-auto w-fit gap-2 my-5 text-white">
            <div className="rounded-full  p-2">
              <img className="text-red-300 bg-title rounded-full p-2"  width={40} src={"/homepage/form/phone.svg"} alt="" />
            </div>
            <div className="rounded-full p-2">
              <img
              className="text-red-300 bg-title rounded-full p-2"
                width={40}
                src={"/homepage/form/email.svg"}
                alt=""
              />
            </div>
            <div className="rounded-full  p-2 ">
              <img className="text-red-300 bg-title rounded-full p-2" width={40} src={"/homepage/form/dot.svg"} alt="" />
            </div>
          </div>
        </div>
        <div className="col-span-1">
          <ContactForm />
        </div>
      </div>
    </div>
  );
}

export default Form;
