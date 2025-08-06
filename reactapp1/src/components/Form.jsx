import { toast, ToastContainer } from "react-toastify";

const Form = () => {
    const handleSubmit = (e) => {
        e.preventDefault();
        const firstName = e.target.firstName.value;
        console.log(firstName);
        if (firstName.length < 3) {
            toast.success("firstName must be greater than 3")
        }
        const lastName = e.target.lastName.value;
        console.log(lastName);
        if (lastName.length < 8) {
            toast.success("lastName must be greater than 8")

        }
        const email = e.target.email.value;
        console.log(email);
        const address = e.target.address.value;
        console.log(address);
        const dob = e.target.dob.value;
        console.log(dob);
        const password = e.target.password.value;
        console.log(password);
        if (password.length < 8) {
            toast.success("password must be greater than 8")
        }
        const confirmpassword = e.target.confirmpassword.value;
        console.log(confirmpassword);
        if (password != confirmpassword) {
            toast.success("password does not match")
            return;
        }
        const currentYear = new Date().getFullYear();
        const inputYear = new Date(dob).getFullYear();
        const age = currentYear - inputYear

        if (age < 18) {
            toast.success("age must be greater than 18")
            return;
        }


    };

    return (
        <form
            onSubmit={handleSubmit}
            style={{

                maxWidth: 400,
                margin: "2rem auto",
                padding: 24,
                border: "1px solid #ddd",
                borderRadius: 12,
                background: "#fafafa",
            }}
        >
            <h2 style={{ textAlign: "center" }}>Registration Form</h2>
            <div style={{ marginBottom: 12 }}>
                <label>
                    First Name
                    <br />
                    <input
                        type="text"
                        name="firstName"
                        required
                        style={{ width: "100%" }}
                    />
                </label>
            </div>
            <div style={{ marginBottom: 12 }}>
                <label>
                    Last Name
                    <br />
                    <input
                        type="text"
                        name="lastName"
                        required
                        style={{ width: "100%" }}
                    />
                </label>
            </div>
            <div style={{ marginBottom: 12 }}>
                <label>
                    Email
                    <br />
                    <input type="email" name="email" required style={{ width: "100%" }} />
                </label>
            </div>
            <div style={{ marginBottom: 12 }}>
                <label>
                    Address
                    <br />
                    <input
                        type="text"
                        name="address"
                        required
                        style={{ width: "100%" }}
                    />
                </label>
            </div>
            <div style={{ marginBottom: 12 }}>
                <label>
                    Date of Birth
                    <br />
                    <input type="date" name="dob" required style={{ width: "100%" }} />
                </label>
            </div>
            <div style={{ marginBottom: 16 }}>
                <label>
                    Password
                    <br />
                    <input
                        type="password"
                        name="password"
                        required
                        style={{ width: "100%" }}
                    />
                </label>
            </div>
            <div style={{ marginBottom: 16 }}>
                <label>
                    Confirm Password
                    <br />
                    <input
                        type="password"
                        name="confirmpassword"
                        required
                        style={{ width: "100%" }}
                    />
                </label>
            </div>
            <button
                type="submit"
                style={{ width: "100%", padding: 10, fontWeight: "bold" }}
            >
                Submit
            </button>
        </form>
    );
};

export default Form;