import swapicon from "../../public/swap.svg"

class NotificationService {
    constructor() {
        if (Notification.permission !== "granted") {
            Notification.requestPermission().then(permission => {
                if (permission === "granted") {
                    console.log("Notification permission granted.");
                } else {
                    console.log("Notification permission denied.");
                }
            });
        }
    }

    showNotification(title, options) {
        if (Notification.permission === "granted") {
            const notify = new Notification(title, options);
            notify.onclick = function(){
                window.open("http://localhost:5173/swap/request")
            }

        } else {
            console.log("Notifications are not permitted.");
        }
    }

    async getRequest(user_id){
        try {
            const res = await fetch(`http://localhost:3000/getAllRequest/${user_id}`);
            const requests = await res.json();
            requests.forEach(req => {
                const notificationOptions = {
                    body: req.title,
                    icon: swapicon,
                    vibrate: [200, 100, 200]
                };
                
                this.showNotification("Swap Request", notificationOptions)
            });
        } catch (error) {
            console.error("Error fetching requests:", error);
        }
    };
}

const notification = new NotificationService() 

export default notification