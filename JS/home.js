let buttons = document.getElementsByClassName('task-submit-btn');

let Due_Task = document.getElementById('due-task') ;

let Total_Task = document.getElementById('total-task') ;

let logContainer = document.getElementById('log-container') ;

let todayDate = document.getElementById('today-date') ;

let today = new Date() ;

const options = { month: 'short' , day : 'numeric' , year : 'numeric'} ;

let date = today.toLocaleDateString('en-US' , options) ;

date = date.replace(',', '');

todayDate.innerText = date ;

    function getRandomColor() {
        const randomHex = Math.floor(Math.random() * 16777215).toString(16);
        return '#' + randomHex.padStart(6, '0');
    }

    document.getElementById('theme-change-btn').addEventListener('click' , function(){
        document.body.style.backgroundColor = getRandomColor() ;
    })

for(let button of buttons){
    
        button.addEventListener('click' , function(){

            alert('Board Updated Successfully.') ; 

            button.disabled = true ; 
            
            button.style.backgroundColor = 'rgba(55, 82, 253, 1)' ;
            
            button.style.opacity = '0.2' ; 
            
            let Current_Value = parseFloat(Due_Task.innerText) - 1 ;            
            
            Due_Task.innerText = Current_Value ;
            
            Current_Total_Task = parseFloat(Total_Task.innerText) + 1 ;
            
            Total_Task.innerText = Current_Total_Task ;

            let logMessage = document.createElement('div') ;
            logMessage.classList.add('log-entry') ;
            
            let time = new Date() ;
            let timeString = time.toLocaleTimeString() ;
            
            let taskBox = button.closest('.task-box') ;
            let taskName = taskBox.querySelector('.task-title').innerText ;

            logMessage.innerText = `You have completed the task ${taskName} at ${timeString}` ;  

            logMessage.style.background = '#F4F7FF';
            logMessage.style.padding = '0.625rem';
            logMessage.style.borderRadius = '0.5rem';
            logMessage.style.marginTop = '0.625rem';
            logMessage.style.fontSize = '0.9rem';
        

            logContainer.prepend(logMessage) ;
        
        })     
        
}



document.getElementById('clear-btn').addEventListener('click' , function(){

            logContainer.classList.add('hidden') ;
})

document.getElementById('discover-btn').addEventListener('click' , function(){
      
            window.open('blog.html' , '_blank') ;
})



