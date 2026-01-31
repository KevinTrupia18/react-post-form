
import { useState } from "react";

export default function BlogForm() {

    const [formData, setFormData] = useState({
        author: "",
        title: "",
        body: "",
        public: false
    });

    function handleChange(e) {
        const { name, value, type, checked } = e.target;

        setFormData({
            ...formData,
            [name]: type === "checkbox" ? checked : value
        });
    }

    function handleSubmit(e) {
        e.preventDefault();
        console.log("Post inviato:", formData);
    }

    return (
        <form onSubmit={handleSubmit}>

            <div>
                <label>Autore</label><br />
                <input
                    type="text"
                    name="author"
                    value={formData.author}
                    onChange={handleChange}
                />
            </div>

            <div>
                <label>Titolo</label><br />
                <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                />
            </div>

            <div>
                <label>Testo</label><br />
                <textarea
                    name="body"
                    value={formData.body}
                    onChange={handleChange}
                />
            </div>

            <div>
                <label>
                    <input
                        type="checkbox"
                        name="public"
                        checked={formData.public}
                        onChange={handleChange}
                    />
                    Post pubblico
                </label>
            </div>

            <button type="submit">Crea Post</button>

        </form>
    );
}
