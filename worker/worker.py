from celery import Celery

celery = Celery('worker', broker='redis://localhost:6379/0')

@celery.task
def process_invoice(invoice_id):
    return f'Processed invoice {invoice_id}'
