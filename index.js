let element=document.querySelectorAll('.drum')
for(let index=0; index< element.length;index++){
    element[index].addEventListener("click", spyro)
    function spyro(){
        alert('i have been clicked') }}


  //   function BellBoy(name, age, status, yearsOfExperience ){
  //       this.name=name;
  //     this. age=age;
  //       status=status;
  //       yearsOfExperience=yearsOfExperience
  //   }
  //  var bell = new BellBoy('sandra', 12, 'single' )
  //  console.log(bell.name)