
// Simple script: AJAX modal loader, form validation and toast notification
document.addEventListener("DOMContentLoaded", function(){
  // Example: load modal content by clicking links with data-modal attribute
  document.querySelectorAll('[data-load-modal]').forEach(function(btn){
    btn.addEventListener('click', function(e){
      e.preventDefault();
      var url = btn.getAttribute('data-load-modal');
      // fetch content and show in bootstrap modal
      fetch(url).then(function(r){ return r.text() }).then(function(html){
        var modalEl = document.getElementById('ajaxModal');
        if(!modalEl){
          // create modal container
          modalEl = document.createElement('div');
          modalEl.id = 'ajaxModal';
          modalEl.className = 'modal fade';
          modalEl.tabIndex = 1;
          modalEl.innerHTML = '<div class="modal-dialog modal-lg"><div class="modal-content"><div class="modal-header"><h5 class="modal-title">تفاصيل</h5><button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button></div><div class="modal-body"></div></div></div>';
          document.body.appendChild(modalEl);
        }
        modalEl.querySelector('.modal-body').innerHTML = html;
        var modal = new bootstrap.Modal(modalEl);
        modal.show();
      }).catch(function(err){
        console.error(err);
        toastr.error('نعتذر الصفحة قيد الصيانة  ');
      });
    });
  });

  // Contact form validation + toast
  var form = document.getElementById('contactForm');
  if(form){
    form.addEventListener('submit', function(e){
      e.preventDefault();
      if(form.checkValidity()){
        // Show success toast (Toastr)
        toastr.success('تم إرسال الرسالة — شكراً لتواصلك معنا');
        form.reset();
      } else {
        toastr.warning('الرجاء تعبئة جميع الحقول بشكل صحيح');
      }
    });
  }

});
